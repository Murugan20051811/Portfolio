import React, { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");
  const [result, setResult] = useState("");

  const register = async () => {
    await axios.post("http://127.0.0.1:5000/register", {
      email,
      password,
    });
    alert("Registered!");
  };

  const login = async () => {
    const res = await axios.post("http://127.0.0.1:5000/login", {
      email,
      password,
    });
    setToken(res.data.token);
    alert("Logged in!");
  };

  const checkSpam = async () => {
    const res = await axios.post(
      "http://127.0.0.1:5000/predict",
      { message },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setResult(res.data.prediction);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Email Spam Detection</h1>

      <h2>Register / Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

      <hr />

      <h2>Check Email</h2>
      <textarea
        placeholder="Paste email content here"
        onChange={(e) => setMessage(e.target.value)}
      />
      <br />
      <button onClick={checkSpam}>Check Spam</button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;