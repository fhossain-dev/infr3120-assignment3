// Module dependencies
let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// Import application routers
let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let assignmentsRouter = require('../routes/assignment');

// Initialize Express application
let app = express();

// MongoDB database connection
const mongoose = require('mongoose');
let DB = require('./db');

mongoose.connect(DB.URI);

let mongoDB = mongoose.connection;

mongoDB.on('error', console.error.bind(console, 'Connection Error'));

mongoDB.once('open', () => {
    console.log('Connected to StudyTrack MongoDB Atlas');
});

// View engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

// Application middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Bootstrap and Font Awesome
app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap')));
app.use('/@fortawesome/fontawesome-free', express.static(path.join(__dirname, '../node_modules/@fortawesome/fontawesome-free')));

// Application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/assignments', assignmentsRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {

    // Provide error details only in development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Render the error page
    res.status(err.status || 500);
    res.render('error', { title: 'Error' });
});

module.exports = app;