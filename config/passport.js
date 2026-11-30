// Authentication dependencies
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

// Google OAuth authentication strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
},
function(accessToken, refreshToken, profile, done) {

    const user = {
        id: profile.id,
        provider: 'google',
        displayName: profile.displayName
    };

    return done(null, user);
}));

// GitHub OAuth authentication strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
},
function(accessToken, refreshToken, profile, done) {

    const user = {
        id: profile.id,
        provider: 'github',
        displayName: profile.displayName || profile.username
    };

    return done(null, user);
}));

// Store authenticated user information in the session
passport.serializeUser(function(user, done) {
    done(null, user);
});

// Restore authenticated user information from the session
passport.deserializeUser(function(user, done) {
    done(null, user);
});

module.exports = passport;