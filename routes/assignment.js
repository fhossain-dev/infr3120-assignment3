// Module dependencies
let express = require('express');
let router = express.Router();

// Connect the router with the assignment model
let Assignment = require('../models/assignment');

// Authentication middleware
function requireAuth(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    return res.redirect('/auth/login');
}

// Protect against cross-origin modification requests
function requireSameOrigin(req, res, next) {
    const expectedOrigin = new URL(
        process.env.GOOGLE_CALLBACK_URL
    ).origin;

    if (req.get('origin') !== expectedOrigin) {
        return res.status(403).send('Invalid request origin');
    }

    next();
}

/* Read Operation - Public Access */

router.get('/', async(req, res, next) => {
    try {
        const Assignmentlist = await Assignment.find();

        res.render('Assignments/list', {
            title: 'Assignments',
            Assignmentlist: Assignmentlist
        });
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Create Operation - Authentication Required */

// Display the add assignment form
router.get('/add', requireAuth, function(req, res, next) {
    res.render('Assignments/add', {
        title: 'Add Assignment'
    });
});

// Process the submitted assignment form
router.post('/add', requireAuth, requireSameOrigin, async(req, res, next) => {
    try {
        let newAssignment = new Assignment({
            name: req.body.name,
            course: req.body.course,
            dueDate: req.body.dueDate,
            description: req.body.description,
            priority: req.body.priority,
            status: req.body.status
        });

        await newAssignment.save();

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Update Operation - Authentication Required */

// Display the edit assignment form
router.get('/edit/:id', requireAuth, async(req, res, next) => {
    try {
        let id = req.params.id;
        let assignment = await Assignment.findById(id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('Assignments/edit', {
            title: 'Edit Assignment',
            assignment: assignment
        });
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

// Process the updated assignment information
router.post('/edit/:id', requireAuth, requireSameOrigin, async(req, res, next) => {
    try {
        let id = req.params.id;
        let assignment = await Assignment.findById(id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        assignment.name = req.body.name;
        assignment.course = req.body.course;
        assignment.dueDate = req.body.dueDate;
        assignment.description = req.body.description;
        assignment.priority = req.body.priority;
        assignment.status = req.body.status;

        await assignment.save();

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

/* Delete Operation - Authentication Required */

// Delete the selected assignment
router.post('/delete/:id', requireAuth, requireSameOrigin, async(req, res, next) => {
    try {
        let id = req.params.id;
        let assignment = await Assignment.findByIdAndDelete(id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments');
    }
    catch(err) {
        console.log(err);
        next(err);
    }
});

module.exports = router;