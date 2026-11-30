// Module dependencies
let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

// Authentication and session dependencies
const session = require('express-session');
const passport = require('./passport');
const mongoStoreModule = require('connect-mongo');
const MongoStore = mongoStoreModule.default || mongoStoreModule;

// Import application routers
let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let assignmentsRouter = require('../routes/assignment');
let authRouter = require('../routes/auth');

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
app.use(logger(function(tokens, req, res) {
    // Avoid logging OAuth authorization codes in URLs
    return [
        tokens.method(req, res),
        req.path,
        tokens.status(req, res),
        tokens['response-time'](req, res),
        'ms'
    ].join(' ');
}));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Bootstrap and Font Awesome
app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap')));

app.use('/@fortawesome/fontawesome-free', express.static(path.join(__dirname, '../node_modules/@fortawesome/fontawesome-free')));

// Trust Render's reverse proxy in production
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Ensure a session secret is configured
if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is required');
}

// Configure persistent session storage
app.use(session({
    name: 'studytrack.sid',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: DB.URI,
        dbName: 'StudyTrackBonus',
        collectionName: 'sessions'
    }),
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initialize Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// Make authentication information available to EJS views
app.use(function(req, res, next) {
    res.locals.user = req.user || null;
    res.locals.isAuthenticated = req.isAuthenticated();
    next();
});

// Application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/assignments', assignmentsRouter);
app.use('/auth', authRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {

    // Provide error details only in development
    res.locals.message = req.app.get('env') === 'development'
        ? err.message
        : 'An error occurred.';

    res.locals.error = req.app.get('env') === 'development'
        ? err
        : {};

    // Render the error page
    res.status(err.status || 500);
    res.render('error', { title: 'Error' });
});

// Export the Express application
module.exports = app;