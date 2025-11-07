import React, { useState } from 'react';
import axios from 'axios';
import API_ENDPOINT from '../config';

function AccountForm() {
  const [accountData, setAccountData] = useState({ 
    solde: '', 
    dateCreation: '', 
    type: 'COURANT' 
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAccountData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault(); 
    
    try {
      const response = await axios.post(`${API_ENDPOINT}/comptes`, accountData);
      if (response.status === 200 || response.status === 201) {
        alert('Account created successfully!');
        setAccountData({ solde: '', dateCreation: '', type: 'COURANT' });
        window.location.reload();
      }
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Failed to create account. Please try again.');
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white">
        <h3 className="card-title mb-0">Create New Account</h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleFormSubmit}>
          <div className="mb-3">
            <label htmlFor="solde" className="form-label fw-semibold">Initial Balance</label>
            <input 
              type="number" 
              id="solde"
              name="solde" 
              className="form-control" 
              value={accountData.solde}
              onChange={handleInputChange} 
              placeholder="Enter initial balance"
              required
              min="0"
              step="0.01"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="dateCreation" className="form-label fw-semibold">Creation Date</label>
            <input 
              type="date" 
              id="dateCreation"
              name="dateCreation" 
              className="form-control" 
              value={accountData.dateCreation}
              onChange={handleInputChange} 
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="type" className="form-label fw-semibold">Account Type</label>
            <select 
              id="type"
              name="type" 
              className="form-select" 
              value={accountData.type}
              onChange={handleInputChange}
            >
              <option value="COURANT">Checking Account</option>
              <option value="EPARGNE">Savings Account</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default AccountForm;

