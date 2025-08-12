import React from 'react';
import FoodList from '../components/FoodList';

const Dashboard = ({ user }) => {
  const handleDownloadInvoice = () => {
    alert('Download Invoice triggered (mock UI)');
  };

  return (
    <div className="container mt-4">
      <h2>Welcome, {user?.email}</h2>
      <button className="btn btn-success mb-3" onClick={handleDownloadInvoice}>
        Download Invoice
      </button>
      <FoodList />
    </div>
  );
};

export default Dashboard;