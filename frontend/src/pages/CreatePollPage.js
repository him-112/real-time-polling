import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePollPage = () => {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]); // Start with two empty options
  const navigate = useNavigate();

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (question.trim === "" || options.some((opt) => opt.trim() === "")) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8010/api/polls", {
        question,
        options,
      });

      navigate(`/poll/${response.data._id}`);
    } catch (error) {
      console.error("Error creating poll:", error);
      alert("Failed to create poll. Please try again.");
    }
  };

  return (
    <div>
      <h2>Create a New Poll</h2>
      <form onSubmit={handleSubmit} className="poll-form">
        <label>Question:</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />

        <label>Options:</label>
        {options.map((option, index) => (
          <input
            key={index}
            type="text"
            value={option}
            onChange={(e) => handleOptionChange(index, e.target.value)}
            required
            placeholder={`Option ${index + 1}`}
          />
        ))}

        <button type="button" onClick={addOption} className="add-option-btn">
          Add Option
        </button>

        <button type="submit">Create Poll</button>
      </form>
    </div>
  );
};

export default CreatePollPage;
