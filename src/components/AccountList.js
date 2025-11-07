import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_ENDPOINT from '../config';

function AccountList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_ENDPOINT}/comptes`);
      setAccounts(response.data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching accounts:', err);
      setError('Failed to load accounts. Please check your connection.');
      setAccounts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="card shadow-sm">
        <div className="card-body text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card shadow-sm border-danger">
        <div className="card-body">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h3 className="card-title mb-0">All Accounts</h3>
        <button className="btn btn-light btn-sm" onClick={fetchAccounts}>
          Refresh
        </button>
      </div>
      <div className="card-body p-0">
        {accounts.length === 0 ? (
          <div className="p-4 text-center text-muted">
            <p>No accounts found. Create your first account above.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Account ID</th>
                  <th scope="col">Balance</th>
                  <th scope="col">Creation Date</th>
                  <th scope="col">Account Type</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map(account => (
                  <tr key={account.id}>
                    <td className="fw-semibold">#{account.id}</td>
                    <td>${parseFloat(account.solde || 0).toFixed(2)}</td>
                    <td>{new Date(account.dateCreation).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${account.type === 'COURANT' ? 'bg-info' : 'bg-warning'}`}>
                        {account.type === 'COURANT' ? 'Checking' : 'Savings'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccountList;

