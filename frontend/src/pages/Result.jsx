import React from 'react';
import { useNavigate } from 'react-router-dom';

function Result() {
  const score = sessionStorage.getItem('score');
  const user = JSON.parse(sessionStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear(); // Clear auth token or flag
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white py-10 px-2 rounded-xl shadow-md text-center">
        <h2 className="text-3xl font-bold mb-4">{user.name}</h2>
        <p className="text-xs mb-6"><strong>{user.email}</strong></p>
        <p className="text-xl mb-6">You scored: <strong>{score}</strong></p>
        <div className="flex justify-between items-center gap-5">
          <button
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          onClick={() => navigate('/quiz')}
        >
          Try Again
        </button>
        <button
          className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
          onClick={handleLogout}
        >
          Logout
        </button>
        </div>
      </div>
    </div>
  );
}

export default Result;