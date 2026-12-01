import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/FormSchema/api";
import "../App.css";
import { email } from "zod";

function Login() {
  const location = useLocation();

  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  const formsubmit = async(e) => {
    e.preventDefault();

    try {
        const response = await API.post("/api/users/login", logindata);

        if(response.data.success === true) {
            alert("Login successful");
            navigate("/dashboard", {state: response.data.message});
        }

    } catch(error) {
        console.log(error);
    }
}
  return (
    <>
      <div className="login-container">
        <form className="login-form" onSubmit={formsubmit}>
          <h2>Login</h2>
          <p>Welcome Back!</p>
          <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} />
          <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} />
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default Login;