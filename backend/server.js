require("dotenv").config();
const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");

const { Server } = require("socket.io");

const pollRoutes = require("./routes/poll.routes");
const Poll = require("./models/poll.model");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT"],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

//API Routes
app.use("/api/polls", pollRoutes);

// Database Connection
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

// Socket.io connection logic
io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  socket.on("join-poll", (pollId) => {
    socket.join(pollId);
    console.log(`User ${socket.id} joined poll ${pollId}`);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
  });
});

// Real-time update logic
// This is a simple but effective way to trigger updates.
// We are using Mongoose's Change Streams to listen for DB changes.
const changeStream = Poll.watch();

changeStream.on("change", async (change) => {
  if (change.operationType === "update") {
    const updatedPoll = await Poll.findById(change.documentKey._id);
    if (updatedPoll) {
      // Emit the updated poll data to all connected clients in the poll room
      io.to(updatedPoll._id.toString()).emit("poll-update", updatedPoll);
    }
  }
});
