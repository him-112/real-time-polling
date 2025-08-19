const express = require("express");
const router = express.Router();
const Poll = require("../models/poll.model");

router.post("/", async (req, res) => {
  try {
    const { question, options } = req.body;
    // Map options text to the required schema format
    const pollOptions = options.map((option) => ({
      text: option,
      votes: 0,
    }));

    const newPoll = new Poll({
      question,
      options: pollOptions,
    });

    const savedPoll = await newPoll.save();
    res.status(201).json(savedPoll);
  } catch (error) {
    console.error("Error creating poll:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET /api/polls/:id - Fetch a specific poll
router.get("/:id", async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }
    res.status(200).json(poll);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/polls/:id/vote - Update vote count for an option
router.put("/:id/vote", async (req, res) => {
  try {
    const { optionId } = req.body;
    const poll = await Poll.findOneAndUpdate(
      { _id: req.params.id, "options._id": optionId },
      { $inc: { "options.$.votes": 1 } },
      { new: true } // Return the updated document
    );

    if(!poll) res.status(404).json({ message: "Poll or options not found" });

    res.status(200).json(poll);

  } catch (error) {
    console.error('Error voting on poll:', error);
    return res.status(500).json({ message: 'Error voting on poll', error });
  }
});

module.exports = router;
