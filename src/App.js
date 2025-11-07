import React from 'react';
import AccountList from './components/AccountList';
import AccountForm from './components/AccountForm';

function App() {
  return (
    <div className="container-fluid px-4 py-5">
      <header className="mb-5">
        <h1 className="display-4 text-center fw-bold">Account Management Portal</h1>
        <p className="lead text-center text-muted">Manage customer accounts efficiently</p>
      </header>
      
      <div className="row">
        <div className="col-lg-6 mb-4">
          <AccountForm />
        </div>
        <div className="col-lg-6 mb-4">
          <AccountList />
        </div>
      </div>
    </div>
  );
}

export default App;