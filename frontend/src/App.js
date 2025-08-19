import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CreatePollPage from './pages/CreatePollPage';
import PollPage from './pages/PollPage';

const App = () => {
  return (
    <div className="container">
      <h1>Real-time Polling App</h1>
      <Routes>
        <Route path="/" element={<CreatePollPage />} />
        <Route path="/poll/:id" element={<PollPage />} />
      </Routes>
    </div>
  );
}

export default App;