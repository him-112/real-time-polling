# Real-time Polling Application

A full-stack web application built with the MERN stack that allows users to create polls, share them, and see the results update in real-time without needing to refresh the page. This project demonstrates a complete data lifecycle, incorporating WebSockets for live functionality.



## ✨ Key Features

  * **Create Polls:** Easily create a new poll with a question and multiple custom options.
  * **Shareable Links:** Every poll has a unique URL that can be shared with others.
  * **Live Voting:** Vote on poll options with a simple click.
  * **Real-time Results:** Poll results are visualized in a bar chart that updates instantly for all connected users as votes are cast, powered by **Socket.io**.
  * **Responsive Design:** Clean and modern UI that works on both desktop and mobile devices.



## 🛠️ Technology Stack

This project is built using the MERN stack and other modern web technologies:

  * **MongoDB:** NoSQL database used to store poll questions, options, and vote counts.
  * **Express.js:** Backend framework for building the RESTful API and handling server logic.
  * **React.js:** Frontend library for building the user interface and components.
  * **Node.js:** JavaScript runtime environment for the server-side.
  * **Socket.io:** Library for enabling real-time, bidirectional communication between clients and the server.
  * **Mongoose:** Object Data Modeler (ODM) for interacting with the MongoDB database.
  * **Recharts:** A composable charting library for visualizing poll results.
  * **Axios:** For making HTTP requests from the client to the server.
  * **React Router:** For handling client-side routing.



## 📂 Project Structure

The project is organized into two main directories:

```
/real-time-polling
├── /backend        # Contains the Node.js, Express, and Socket.io server
│   ├── /models     # Mongoose data schemas
│   ├── /routes     # API route definitions
│   ├── .env        # Environment variables (needs to be created)
│   └── server.js   # Main server entry point
│
└── /frontend       # Contains the React client application
    ├── /src
    │   ├── /components # Reusable React components (e.g., ResultsChart)
    │   ├── /pages      # Page components (e.g., CreatePollPage, PollPage)
    │   ├── App.js      # Main app component with routing
    │   └── index.js    # Entry point for the React app
```



## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have the following software installed on your machine:

  * **Node.js** (v14 or newer) - [Download here](https://nodejs.org/)
  * **npm** (comes with Node.js)
  * **MongoDB** - You can either install it locally or use a free cloud service like [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).

### Installation & Setup

**1. Clone the Repository**

```bash
git clone https://github.com/your-username/real-time-polling.git
cd real-time-polling
```

**2. Set up the Backend**

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install
```

Create a `.env` file in the `/backend` directory and add your environment variables.

**File: `backend/.env`**

```
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

  * Replace `your_mongodb_connection_string_here` with your actual MongoDB connection string.

**3. Set up the Frontend**

Open a **new terminal window** and navigate to the frontend directory.

```bash
# Navigate to the frontend directory from the root
cd frontend

# Install dependencies
npm install
```

**4. Run the Application**

You need to have both the backend and frontend servers running simultaneously.

  * **In your first terminal (for the backend):**

    ```bash
    # (make sure you are in the /backend directory)
    npm start
    ```

    Your backend server should now be running on `http://localhost:5000`.

  * **In your second terminal (for the frontend):**

    ```bash
    # (make sure you are in the /frontend directory)
    npm start
    ```

    Your React development server will open automatically in your browser at `http://localhost:3000`.

