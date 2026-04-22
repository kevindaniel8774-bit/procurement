import React from 'react';
import './App.css';

function App() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">Antigravity</div>
        <nav className="sidebar-nav">
          <ul>
            <li className="active"><a href="#">Dashboard</a></li>
            <li><a href="#">Create RFQ</a></li>
            <li><a href="#">Quotes</a></li>
            <li><a href="#">Compare</a></li>
            <li><a href="#">Reports</a></li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h1>Dashboard</h1>
          <div className="header-actions">
            <button className="btn-primary">+ Create New RFQ</button>
          </div>
        </header>

        <section className="summary-cards">
          <div className="card">
            <h3>Active RFQs</h3>
            <div className="card-value">12</div>
          </div>
          <div className="card">
            <h3>Quotes Received</h3>
            <div className="card-value">45</div>
            <div className="card-trend text-success">↑ 12% this week</div>
          </div>
          <div className="card">
            <h3>Pending Approvals</h3>
            <div className="card-value text-warning">8</div>
          </div>
        </section>

        <section className="recent-activity">
          <h2>Recent Quotes</h2>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Vendor</th>
                  <th>RFQ</th>
                  <th>Total Cost</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Acme Corp</td>
                  <td>RFQ-1029: Office Supplies</td>
                  <td>$1,200</td>
                  <td><span className="badge badge-success">Received</span></td>
                </tr>
                <tr>
                  <td>Globex</td>
                  <td>RFQ-1029: Office Supplies</td>
                  <td>$1,180</td>
                  <td><span className="badge badge-success">Received</span></td>
                </tr>
                <tr>
                  <td>Initech</td>
                  <td>RFQ-1030: IT Hardware</td>
                  <td>--</td>
                  <td><span className="badge badge-warning">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
