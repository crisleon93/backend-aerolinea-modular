const express = require('express');
const router = express.Router();
const assignmentController = require('../controllers/assignmentController');

router.get('/asignaciones', assignmentController.getAllAssignments);
router.get('/asignaciones/:id', assignmentController.getAssignmentById);
router.post('/asignaciones', assignmentController.createAssignment);
router.put('/asignaciones/:id', assignmentController.updateAssignment);
router.delete('/asignaciones/:id', assignmentController.deleteAssignment);

module.exports = router;
