# Job Application Platform

A web application built with Node.js, Express, and MongoDB that allows employers to post jobs and freelancers to apply for them.

## Features

- User authentication (signup/login) for clients (employers) and freelancers
- Employers can post job listings
- Freelancers can browse and apply to jobs
- Employers can view applications for their jobs
- Session-based authentication
- Responsive UI with EJS templates

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: bcrypt for password hashing, express-session for sessions
- **Frontend**: EJS templating engine, CSS
- **Other**: bcrypt, express-session

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd project2
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up MongoDB:
   - Ensure MongoDB is running locally or update the connection string in `main.js` to point to your MongoDB instance.
   - The current connection string points to a MongoDB Atlas cluster.

4. Start the application:
   ```
   node main.js
   ```

5. Open your browser and navigate to `http://localhost:5000`

## Usage

- **Signup/Login**: Create an account or log in as a client (employer) or freelancer.
- **Employer Dashboard**: Post new jobs and view applications.
- **Freelancer Dashboard**: Browse available jobs and apply.
- **Job Management**: Employers can add jobs via the addJob page.

## Project Structure

```
project2/
├── main.js              # Main application file
├── package.json         # Dependencies and scripts
├── job.css              # Stylesheet
├── models/              # Mongoose models
│   ├── application.js
│   ├── client.js
│   └── jobs.js
└── views/               # EJS templates
    ├── addJob.ejs
    ├── apply.ejs
    ├── employer.ejs
    ├── freelancer.ejs
    ├── login.ejs
    └── signup.ejs
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.