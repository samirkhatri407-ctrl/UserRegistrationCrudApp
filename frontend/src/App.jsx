import { useState } from "react";
import DirectoryPage from "./pages/DirectoryPage.jsx";
import RegistrationPage from "./pages/RegistrationPage.jsx";

function App() {
  const [page, setPage] = useState("directory");
  const [editingUser, setEditingUser] = useState(null);

  function startEditing(user) {
    setEditingUser(user);
    setPage("register");
  }

  function finishEditing() {
    setEditingUser(null);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => setPage("directory")}>
          <span className="brand-mark">U</span>
          <span>PeopleHub</span>
        </button>
        <nav className="nav-tabs" aria-label="Main navigation">
          <button
            className={page === "directory" ? "nav-button active" : "nav-button"}
            type="button"
            onClick={() => { finishEditing(); setPage("directory"); }}
          >
            Directory
          </button>
          <button
            className={page === "register" ? "nav-button active" : "nav-button"}
            type="button"
            onClick={() => { finishEditing(); setPage("register"); }}
          >
            Register user
          </button>
        </nav>
        <a className="api-link" href="/swagger-ui.html" target="_blank" rel="noreferrer">API Docs</a>
      </header>
      <div className="page-content">
        {page === "directory" ? (
          <DirectoryPage onEdit={startEditing} />
        ) : (
          <RegistrationPage editingUser={editingUser} onFinishEditing={finishEditing} />
        )}
      </div>
    </main>
  );
}

export default App;
