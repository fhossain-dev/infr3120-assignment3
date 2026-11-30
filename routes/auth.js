// Authentication dependencies
const express = require('express');
const passport = require('passport');

const router = express.Router();

// Display the login page
router.get('/login', function(req, res) {
    if (req.isAuthenticated()) {
        return res.redirect('/assignments');
    }

    res.render('auth/login', {
        title: 'Login',
        loginError: req.query.error === '1'
    });
});

// Initiate Google OAuth authentication
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

// Handle Google's authentication callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login?error=1'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

// Initiate GitHub OAuth authentication
router.get('/github', passport.authenticate('github'));

// Handle GitHub's authentication callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login?error=1'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

// Log out the authenticated user
router.post('/logout', function(req, res, next) {

    // Prevent cross-origin logout requests
    const expectedOrigin = new URL(
        process.env.GOOGLE_CALLBACK_URL
    ).origin;

    if (req.get('origin') !== expectedOrigin) {
        return res.status(403).send('Invalid request origin');
    }

    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        req.session.destroy(function(err) {
            if (err) {
                return next(err);
            }

            res.clearCookie('studytrack.sid');
            res.redirect('/');
        });
    });
});

module.exports = router;