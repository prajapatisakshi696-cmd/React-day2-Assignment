import { useState } from "react";

export default function RegistrationForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (field, value) => {
    let msg = "";

    switch (field) {
      case "name":
        if (value.length < 2) msg = "Name must be at least 2 characters";
        break;

      case "email":
        if (!/^\S+@\S+\.\S+$/.test(value)) msg = "Invalid email format";
        break;

      case "password":
        if (value.length < 8) msg = "Password must be at least 8 characters";
        break;

      case "confirm":
        if (value !== form.password) msg = "Passwords do not match";
        break;

      default:
        break;
    }

    return msg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    setErrors({
      ...errors,
      [name]: validate(name, value),
    });
  };

  const isFormValid =
    form.name &&
    form.email &&
    form.password &&
    form.confirm &&
    Object.values(errors).every((e) => e === "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) setSubmitted(true);
  };

  return (
    <div style={{ padding: 20, maxWidth: 350 }}>
      <h1>Registration Form</h1>

      {submitted ? (
        <h3 style={{ color: "green" }}>Form submitted successfully!</h3>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label> <br />
            <input name="name" value={form.name} onChange={handleChange} />
            <p style={{ color: "red" }}>{errors.name}</p>
          </div>

          <div>
            <label>Email:</label> <br />
            <input name="email" value={form.email} onChange={handleChange} />
            <p style={{ color: "red" }}>{errors.email}</p>
          </div>

          <div>
            <label>Password:</label> <br />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.password}</p>
          </div>

          <div>
            <label>Confirm Password:</label> <br />
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.confirm}</p>
          </div>

          <button type="submit" disabled={!isFormValid}>
            Submit
          </button>
        </form>
      )}
    </div>
  );
}