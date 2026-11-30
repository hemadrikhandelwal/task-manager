const App = () => {
  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-logo">TF</span>
          <span className="brand-name">TaskFlow</span>
        </div>
        <nav aria-label="Task navigation">
          <ul className="sidebar-nav">
            <li>
              <button type="button" className="nav-item active">
                <span>All Tasks</span>
                <span className="count-badge">0</span>
              </button>
            </li>
            <li>
              <button type="button" className="nav-item">
                <span>Active Tasks</span>
                <span className="count-badge">0</span>
              </button>
            </li>
            <li>
              <button type="button" className="nav-item">
                <span>Completed Tasks</span>
                <span className="count-badge">0</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>


      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Tasks</h1>
            <p className="dashboard-subtitle">
              Organize, prioritize, and track your daily activities.
            </p>
          </div>

          <button type="button" className="btn btn-primary">
            + Add New Task
          </button>
        </header>

        {/* Filter Tabs */}
        <div className="filter-bar" role="tablist" aria-label="Filter tasks">
          <button type="button" className="filter-tab active">
            All
          </button>
          <button type="button" className="filter-tab">
            Active
          </button>
          <button type="button" className="filter-tab">
            Completed
          </button>
        </div>

        {/* Task List / Empty State Area */}
        <section aria-label="Task list">
          <div className="empty-state">
            <div className="empty-state-icon" aria-hidden="true">
              ✓
            </div>
            <h2 className="empty-state-title">No tasks yet</h2>
            <p className="empty-state-text">
              Create your first task to start organizing your day.
            </p>
            <button type="button" className="btn btn-primary">
              + Create First Task
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
