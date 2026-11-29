// Module dependencies
let express = require('express');
let router = express.Router();

// Display the StudyTrack homepage
router.get('/', function(req, res, next) {
    res.render('index', {
        title: 'Home'
    });
});

module.exports = router;