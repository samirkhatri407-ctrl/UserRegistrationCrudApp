import { useState } from "react";
import { registerUser, updateUser } from "../api/usersApi.js";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  dateOfBirth: "",
  phoneNumber: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  stateProvince: "",
  postalCode: "",
  country: ""
};

const profileFields = [
  { name: "firstName", label: "First name", required: true },
  { name: "lastName", label: "Last name", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
  { name: "dateOfBirth", label: "Date of birth", type: "date", required: true },
  { name: "phoneNumber", label: "Phone number", type: "tel" },
  { name: "addressLine1", label: "Address line 1" },
  { name: "addressLine2", label: "Address line 2" },
  { name: "city", label: "City" },
  { name: "stateProvince", label: "State / province" },
  { name: "postalCode", label: "Postal code" },
  { name: "country", label: "Country" }
];

export default function RegistrationPage({ editingUser, onFinishEditing }) {
  const [form, setForm] = useState(editingUser ? { ...editingUser, password: "" } : emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      if (editingUser) {
        await updateUser(editingUser.id, {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          dateOfBirth: form.dateOfBirth,
          phoneNumber: form.phoneNumber,
          addressLine1: form.addressLine1,
          addressLine2: form.addressLine2,
          city: form.city,
          stateProvince: form.stateProvince,
          postalCode: form.postalCode,
          country: form.country,
          active: form.active
        });
        setMessage("Profile updated successfully.");
        setForm(emptyForm);
        onFinishEditing();
      } else {
        await registerUser(form);
        setForm(emptyForm);
        setMessage("User registered successfully.");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  function cancelEdit() {
    setForm(emptyForm);
    onFinishEditing();
  }

  return (
    <section className="registration-layout">
      <aside className="intro-card">
        <span className="feature-icon" aria-hidden="true">+</span>
        <p className="eyebrow">{editingUser ? "PROFILE SETTINGS" : "NEW ACCOUNT"}</p>
        <h2>{editingUser ? "Update the details" : "Create a new user"}</h2>
        <p>
          {editingUser
            ? "Make changes and save them to the user directory."
            : "Add a complete profile to the people directory."}
        </p>
        <div className="intro-divider" />
        <p className="privacy-note">Passwords are securely hashed and are never returned by the API.</p>
      </aside>

      <div className="form-card">
        <div className="form-card-heading">
          <div>
            <p className="eyebrow">{editingUser ? "EDIT USER" : "REGISTRATION"}</p>
            <h1>{editingUser ? "Edit profile" : "Join the directory"}</h1>
          </div>
          {editingUser && (
            <button className="button ghost" type="button" onClick={cancelEdit}>Cancel</button>
          )}
        </div>

        {message && <p className="notice success" role="status">{message}</p>}
        {error && <p className="notice error" role="alert">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {profileFields.map((field) => (
              <label className="field" key={field.name}>
                <span>{field.label}{field.required && <strong> *</strong>}</span>
                <input
                  name={field.name}
                  type={field.type || "text"}
                  value={form[field.name] || ""}
                  onChange={handleChange}
                  required={field.required}
                  maxLength={field.name === "email" ? 254 : undefined}
                />
              </label>
            ))}

            {!editingUser && (
              <label className="field password-field">
                <span>Password <strong>*</strong></span>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  minLength="8"
                  maxLength="72"
                  autoComplete="new-password"
                  required
                  placeholder="At least 8 characters"
                />
              </label>
            )}

            {editingUser && (
              <label className="checkbox-field">
                <input
                  name="active"
                  type="checkbox"
                  checked={form.active}
                  onChange={(event) => setForm((current) => ({ ...current, active: event.target.checked }))}
                />
                <span>Account is active</span>
              </label>
            )}
          </div>

          <button className="button primary submit-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingUser ? "Save changes" : "Create account"}
          </button>
        </form>
      </div>
    </section>
  );
}
