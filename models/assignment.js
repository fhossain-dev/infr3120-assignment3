// Import Mongoose
const { default: mongoose, Collection } = require("mongoose");

// Define the assignment schema
let assignmentModel = mongoose.Schema({
    name: String,
    course: String,
    dueDate: String,
    description: String,
    priority: String,
    status: String
},
{
    collection: "assignments"
});

// Export the assignment model
module.exports = mongoose.model('Assignment', assignmentModel);