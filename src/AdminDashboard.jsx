import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <span className="header-icon">📚</span>
          <h1 className="header-title">Edubridge Admin</h1>
        </div>
        <div className="header-right">
          <span className="welcome-text">Welcome, Admin User</span>
          <button className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-main">
        {/* Sidebar */}
        <aside className="sidebar">
          <div
            className={`sidebar-item ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <span className="sidebar-icon">📊</span>
            <span>Overview</span>
          </div>
          <div
            className={`sidebar-item ${activeTab === "users" ? "active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            <span className="sidebar-icon">👥</span>
            <span>User Management</span>
          </div>
          <div
            className={`sidebar-item ${activeTab === "courses" ? "active" : ""}`}
            onClick={() => setActiveTab("courses")}
          >
            <span className="sidebar-icon">📖</span>
            <span>Course Management</span>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          {activeTab === "overview" && (
            <div className="overview-section">
              <h2 className="section-title">Dashboard Overview</h2>
              <div className="stats-container">
                <div className="stat-card">
                  <div className="stat-icon">👨‍🏫</div>
                  <div className="stat-info">
                    <p className="stat-label">Total Teachers</p>
                    <p className="stat-value">2</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">👨‍🎓</div>
                  <div className="stat-info">
                    <p className="stat-label">Total Students</p>
                    <p className="stat-value">3</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📚</div>
                  <div className="stat-info">
                    <p className="stat-label">Total Courses</p>
                    <p className="stat-value">3</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="placeholder-section">
              <h2 className="section-title">User Management</h2>
              <p>User management interface will be implemented here.</p>
            </div>
          )}

          {activeTab === "courses" && (
            <div className="placeholder-section">
              <h2 className="section-title">Course Management</h2>
              <p>Course management interface will be implemented here.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
