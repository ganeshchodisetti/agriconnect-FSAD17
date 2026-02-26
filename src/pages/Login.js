import React, { useState } from "react";

function Login() {
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if(role === "farmer") {
      window.location.href = "/farmer";
    }
    if(role === "expert") {
      window.location.href = "/expert";
    }
    if(role === "public") {
      window.location.href = "/public";
    }
    if(role === "admin") {
      window.location.href = "/admin";
    }
  };

  return (
    <div style={{padding:"40px", textAlign:"center"}}>
      <h2>Login</h2>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="farmer">Farmer</option>
        <option value="expert">Expert</option>
        <option value="public">Public</option>
        <option value="admin">Admin</option>
      </select>

      <br/><br/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;