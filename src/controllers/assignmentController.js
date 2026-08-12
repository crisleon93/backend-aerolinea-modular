const assignmentService = require('../services/assignmentService');

class AssignmentController {
  async getAllAssignments(req, res) {
    try {
      const assignments = await assignmentService.getAllAssignments();
      return res.status(200).json(assignments);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async getAssignmentById(req, res) {
    try {
      const assignment = await assignmentService.getAssignmentById(req.params.id);
      return res.status(200).json(assignment);
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async createAssignment(req, res) {
    try {
      const newAssignment = await assignmentService.registerAssignment(req.body);
      return res.status(201).json(newAssignment);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async updateAssignment(req, res) {
    try {
      const updated = await assignmentService.updateAssignment(req.params.id, req.body);
      return res.status(200).json(updated);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async deleteAssignment(req, res) {
    try {
      const deleted = await assignmentService.deleteAssignment(req.params.id);
      return res.status(200).json({ message: 'Asignación eliminada correctamente', data: deleted });
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new AssignmentController();
