import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import io from "socket.io-client";
import ResultsChart from "../components/ResultsChart";

const socket = io("http://localhost:8010");

const PollPage = () => {
  const { id } = useParams();
  const [poll, setPoll] = useState(null);
  const [voted, setVoted] = useState(false);

  useEffect(() => {
    // Fetch initial poll data
    const fetchPoll = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8010/api/polls/${id}`
        );
        setPoll(response.data);
      } catch (error) {
        console.error("Error fetching poll:", error);
      }
    };
    fetchPoll();

    // Join the poll room
    socket.emit("join-poll", id);

    // Listen for real-time updates
    socket.on("poll-update", (updatedPoll) => {
      if (updatedPoll._id === id) {
        setPoll(updatedPoll);
      }
    });

    // Clean up the socket connection when the component unmounts
    return () => {
      socket.disconnect();
    };
  }, [id]); // Rerun effect if the poll ID changes

  const handleVote = async (optionId) => {
    if (voted) {
      alert("You have already voted on this poll.");
      return;
    }
    try {
      await axios.put(`http://localhost:8010/api/polls/${id}/vote`, {
        optionId,
      });
      setVoted(true); // Prevent user from voting again on this session
    } catch (error) {
      console.error("Error voting:", error);
    }
  };

  const pollUrl = window.location.href;

  if (!poll) {
    return <div>Loading poll...</div>;
  }

  return (
    <div>
      <h2>{poll.question}</h2>
      <div className="poll-options">
        {poll.options.map((option) => (
          <button
            key={option._id}
            onClick={() => handleVote(option._id)}
            disabled={voted}
          >
            {option.text}
          </button>
        ))}
      </div>

      <div className="results-container" style={{ marginTop: "30px" }}>
        <h3>Results</h3>
        <ResultsChart data={poll} />
      </div>

      <div className="share-link">
        <strong>Share this poll:</strong>
        <input
          type="text"
          value={pollUrl}
          readOnly
          onClick={(e) => e.target.select()}
        />
      </div>
    </div>
  );
};

export default PollPage;
