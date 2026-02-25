const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const session = require('express-session');
const Client = require('./models/client');
const Job = require('./models/jobs');
const Applicaton = require('./models/application');
const app = express();
const SALT_ROUNDS = 10;
app.use(express.json());

const dburi = "mongodb+srv://ritaltamer12_db_user:9AtMuUjaaz9jcl2h@cluster0.kwdeplk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(dburi).then(() => {
    console.log("Connected to DB");
    app.listen(5000);
  }).catch((err) => console.log(err));

app.set("views","./views");
app.use(express.static(__dirname));
app.set('view engine' , 'ejs');
app.use(express.urlencoded({extended:true}));

app.use(session({
    secret: 'secrest-key-change',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use((req,res,next) =>{
    res.locals.session = req.session;
    next();
});

app.get('/',(req,res)=> {
    res.render('login',{ query:req.query});
})

app.get('/signup',(req,res)=> {
    res.render('signup')
})

app.get('/employer',(req,res)=> {
    Applicaton.find().then((result) => {

        res.render('employer',{application : result});

    }).catch((err) => console.log(err)); 
})

app.get('/freelancer',(req,res)=> {
    Job.find().then((result) => {

        res.render('freelancer',{jobs : result});

    }).catch((err) => console.log(err)); 
})

app.get('/addJob',(req,res)=> {
    res.render('addJob')
})

app.get('/apply',(req,res)=> {
    res.render('apply')
})


app.post('/addJob', (req,res) => {
    const newJob = new Job({
        title: req.body.title,
        description: req.body.description,
        requiredSkill: req.body.requiredSkill,
        experienceLevel: req.body.experienceLevel,
        salaryMin: req.body.salaryMin,
        salaryMax: req.body.salaryMax,
        location: req.body.location,
    });

    newJob.save() .then(()=> res.redirect('/employer'))
    .catch((err)=> console.log(err));
});

app.post('/apply', (req,res) => {
    const newApp = new Applicaton({
        seekerName : req.body.seekerName,
        resume : req.body.resume,
    });

    newApp.save().then(()=> res.redirect('/freelancer'))
    .catch((err)=> console.log(err));
})

app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);
            return res.redirect('/freelancer'); // Redirect to safe page even on error
        }
        res.clearCookie('connect.sid'); // Clear session cookie
        res.redirect('/?logout=true'); // Redirect to login with success message
    });
});

app.post('/', async (req,res) => {
    const username = req.body.username
    const password = req.body.password
    const Usertype = req.body.Usertype

    try{
       const User = await Client.findOne({ username });

       if(!User) {
        return res.json({ message: 'user not found'});
       }
       const hashed_password1 = await bcrypt.hash(password , SALT_ROUNDS);
       console.log(hashed_password1)
       const isMatch = await bcrypt.compare(password, User.password);
        if (!isMatch) {
            return res.json({ message: 'incorrect password' });
        }
        req.session.username = User.username;
        req.session.Usertype = User.Usertype;
        req.session.userId = User._id;
        if (User.Usertype === 'jobSeeker') {
            return res.redirect('/freelancer')
        }
        else{
            return res.redirect('/employer')
        }
       }
     catch (err) {
        console.log(err);
    }
});

app.post('/signup', async (req,res) => {
    const username = req.body.username
    const password = req.body.password
    const Usertype = req.body.Usertype
    const Skills = req.body.Skills
    const resume = req.body.resume
    const experience = req.body.experience


    try{
        const Existingclient = await Client.findOne({ username });
        if (Existingclient){
             return res.json({ message: 'username taken'});
        }
        const hashed_password = await bcrypt.hash(password , SALT_ROUNDS)
        const newclient = new Client ({
            username,
            password : hashed_password,
            Usertype,
            Skills,
            resume,
            experience: {
                company : req.body.expCompany,
                position : req.body.expPosition,
                duration : req.body.expDuration
            }
        });
        await newclient.save();
        res.redirect('/?registerd=true');
    }catch (err) {
        console.log(err);
    }
});