const express = require("express");
const router = express.Router();
const Record = require("../models/Record");
const roleMiddleware = require("../middleware/roleMiddleware");

// CREATE (Admin only)
router.post("/", roleMiddleware("admin"), async (req, res) => {
  try {
   res.json({
  message: "Record created successfully",
  data: req.body
});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET ALL (All roles)
router.get("/", async (req, res) => {
  const records = await Record.find();
  res.json(records);
});

// UPDATE (Admin only)
router.put("/:id", roleMiddleware("admin"), async (req, res) => {
  const updated = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE (Admin only)
router.delete("/:id", roleMiddleware("admin"), async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;