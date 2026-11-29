import { useEffect, useState } from "react";
import { deleteAllUsers, deleteUser, getUsers } from "../api/usersApi.js";

export default function DirectoryPage({ onEdit }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [expandedUserId, setExpandedUserId] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    setError("");
    try {
      setUsers(await getUsers());
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(user) {
    if (!window.confirm(`Delete ${user.firstName} ${user.lastName}?`)) return;
    try {
      await deleteUser(user.id);
      if (expandedUserId === user.id) {
        setExpandedUserId(null);
      }
      setMessage("User deleted.");
      await loadUsers();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleDeleteAll() {
    if (!window.confirm("Delete every user record? This cannot be undone.")) return;
    try {
      await deleteAllUsers();
      setUsers([]);
      setMessage("All user records were removed.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const visibleUsers = users.filter((user) => {
    const text = `${user.firstName} ${user.lastName} ${user.email} ${user.city || ""} ${user.country || ""}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <section className="directory-page">
      <div className="directory-heading">
        <div>
          <p className="eyebrow">PEOPLE DIRECTORY</p>
          <h1>All users <span className="count">{users.length}</span></h1>
        </div>
        <div className="directory-actions">
          <button className="button ghost" type="button" onClick={loadUsers}>Refresh</button>
          {users.length > 0 && (
            <button className="button danger" type="button" onClick={handleDeleteAll}>Clear all</button>
          )}
        </div>
      </div>

      {message && <p className="notice success" role="status">{message}</p>}
      {error && <p className="notice error" role="alert">{error}</p>}

      <div className="directory-tools">
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email, or location"
            aria-label="Search users"
          />
        </label>
      </div>

      {loading ? (
        <div className="loading-state">Loading directory...</div>
      ) : visibleUsers.length === 0 ? (
        <div className="empty-card">
          <span className="empty-icon" aria-hidden="true">◎</span>
          <h2>{search ? "No matches found" : "The directory is empty"}</h2>
          <p>{search ? "Try a different search phrase." : "Create a new account to add the first person."}</p>
        </div>
      ) : (
        <div className="user-grid">
          {visibleUsers.map((user) => (
            <article
              className={expandedUserId === user.id ? "user-card expanded" : "user-card"}
              key={user.id}
            >
              <button
                className="user-card-summary"
                type="button"
                aria-expanded={expandedUserId === user.id}
                aria-controls={`user-details-${user.id}`}
                onClick={() => setExpandedUserId(expandedUserId === user.id ? null : user.id)}
              >
                <span className="avatar" aria-hidden="true">
                  {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                </span>
                <span className="user-card-main">
                  <span className="user-name-row">
                    <span className="user-card-name">{user.firstName} {user.lastName}</span>
                    <span className={user.active ? "status active" : "status inactive"}>
                      {user.active ? "Active" : "Inactive"}
                    </span>
                  </span>
                  <span className="user-email">{user.email}</span>
                  <span className="user-summary-details">
                    <span>
                      <span className="summary-label">Location</span>
                      <span className="summary-value">{[user.city, user.country].filter(Boolean).join(", ") || "Not provided"}</span>
                    </span>
                    <span>
                      <span className="summary-label">Date of birth</span>
                      <span className="summary-value">{user.dateOfBirth || "Not provided"}</span>
                    </span>
                  </span>
                  <span className="details-toggle">{expandedUserId === user.id ? "Hide details −" : "View full details +"}</span>
                </span>
              </button>

              {expandedUserId === user.id && (
                <div className="user-details" id={`user-details-${user.id}`}>
                  <h3>Profile details</h3>
                  <dl className="details-list">
                    <div><dt>Phone</dt><dd>{user.phoneNumber || "Not provided"}</dd></div>
                    <div><dt>Address</dt><dd>{[user.addressLine1, user.addressLine2].filter(Boolean).join(", ") || "Not provided"}</dd></div>
                    <div><dt>City</dt><dd>{user.city || "Not provided"}</dd></div>
                    <div><dt>State / province</dt><dd>{user.stateProvince || "Not provided"}</dd></div>
                    <div><dt>Postal code</dt><dd>{user.postalCode || "Not provided"}</dd></div>
                    <div><dt>Country</dt><dd>{user.country || "Not provided"}</dd></div>
                    <div><dt>Created</dt><dd>{user.createdAt ? new Date(user.createdAt).toLocaleString() : "Not provided"}</dd></div>
                    <div><dt>Last updated</dt><dd>{user.updatedAt ? new Date(user.updatedAt).toLocaleString() : "Not provided"}</dd></div>
                  </dl>
                </div>
              )}
              <div className="card-actions">
                <button className="text-button" type="button" onClick={() => onEdit(user)}>Edit profile</button>
                <button className="text-button delete" type="button" onClick={() => handleDelete(user)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
