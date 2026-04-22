import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";
import { body, validationResult } from "express-validator";

const router = express.Router();

//  CREATE TASK
router.post(
  "/",
  auth,
  [body("title").notEmpty().withMessage("Title is required")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const task = await Task.create({
        title: req.body.title,
        description: req.body.description,
        user: req.user.id,
      });

      res.status(201).json(task);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  },
);

//  GET TASKS
router.get("/", auth, async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "admin") {
      tasks = await Task.find();
    } else {
      tasks = await Task.find({ user: req.user.id });
    }

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

//  UPDATE TASK
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    //  owner check
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;

    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

//  DELETE TASK
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    // owner check
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not allowed" });
    }

    await task.deleteOne();

    res.json({ msg: "Task deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;
