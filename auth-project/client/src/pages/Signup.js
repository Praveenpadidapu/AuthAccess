import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/signup",
        form
      );

      alert("Signup Successful");
      navigate("/");

    } catch (err) {
  console.log("ERROR:", err.response?.data);
  alert(err.response?.data?.msg || "Signup Failed");
}
  };

  
    return (
  <div className="container">
    <div className="card">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />

        <input name="email" placeholder="Email" onChange={handleChange} required />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Signup</button>
      </form>

      <p className="link" onClick={() => navigate("/")}>
        Already have an account? Login
      </p>
    </div>
  </div>
);
}

export default Signup;