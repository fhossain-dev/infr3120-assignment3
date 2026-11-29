
# StudyTrack - Student Assignment Management System

## Project Overview

StudyTrack is a full-stack web application designed to help
students organize their coursework, manage assignment deadlines,
prioritize tasks, and track their academic progress.

The application was developed for Assignment 3 of INFR 3120U -
Web & Script Programming at Ontario Tech University.

## Project Links

- Live Website (Render): https://infr3120-assignment3-41yt.onrender.com
- GitHub Repository: https://github.com/fhossain-dev/infr3120-assignment3

## Features

- Professional and responsive homepage
- Assignment management dashboard
- Create new assignments
- View existing assignments
- Update assignment information
- Delete assignments with a confirmation message
- Dynamic assignment statistics
- Colour-coded priority and status indicators
- Shared navigation bar and footer
- MongoDB Atlas cloud database integration
- Environment-based database credential configuration

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- EJS
- MongoDB Atlas
- Mongoose
- Bootstrap
- Font Awesome
- Git and GitHub

## CRUD Operations

| Operation | Description |
|-----------|-------------|
| Create | Add new assignments to the database |
| Read | Display existing assignment documents |
| Update | Modify existing assignment information |
| Delete | Remove assignments after user confirmation |

## Assignment Information

Each assignment contains the following information:

- Assignment name
- Course code
- Due date
- Description
- Priority
- Completion status

## Project Structure

- config/ - Application and database configuration
- models/ - Mongoose assignment model
- routes/ - Application routing and CRUD operations
- views/ - EJS page templates and shared partials
- public/ - CSS and static application resources
- server.js - Application entry point
- package.json - Project dependencies and scripts
- .gitignore - Excluded files and directories

## Installation and Setup

1. Clone the GitHub repository.

2. Install the required dependencies:

   npm install

3. Create a .env file in the root project directory.

4. Configure your MongoDB Atlas connection:

   MONGODB_URI=your_mongodb_connection_string

5. Start the application:

   npm start

6. Open the application at:

   http://localhost:3000

## Database Configuration and Security

The application uses MongoDB Atlas for cloud-based data storage.
Mongoose is used to define the assignment model and perform
database operations.

Database credentials are stored in a local .env file rather than
being hardcoded into the application source code.

The .gitignore file excludes environment variables,
node_modules, and log files from the public GitHub repository.

The application uses POST requests for operations that modify
or delete assignment records.

The base version is a public CRUD demonstration and does not
currently restrict modifications to authenticated users.

## Design

The user interface uses Bootstrap, Font Awesome, and a customized
CSS stylesheet located in public/stylesheets/style.css.

The StudyTrack interface uses a consistent navy-blue colour
scheme, responsive layouts, dashboard cards, and styled forms.

## References and Acknowledgements

### Course Materials

- INFR 3120U - Web & Script Programming lecture materials
- Professor's classroom ExpressJS project
- CRUD Part 1 classroom project
- MongoDB and Mongoose lecture materials
- Course-provided EJS form and navigation examples

### Frameworks and Libraries

- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- EJS: https://ejs.co/
- MongoDB: https://www.mongodb.com/
- Mongoose: https://mongoosejs.com/
- Bootstrap: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/

### Assistance

AI assistance was used as a supporting learning resource only throughout this project, including explaining and understanding certain course concepts and material, troubleshooting errors, debugging, and reviewing overall functionality.

I worked through the entire application setup, code creation, database configuration, functional testing, and GitHub version control throughout the development process.

Course materials and additional resources are acknowledged in the relevant sections of this README.

## Author

Farhan Hossain

Ontario Tech University

INFR 3120U - Web & Script Programming

Fall 2026
