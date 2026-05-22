import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange =
    (e) => {
      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const response =
          await API.post(
            "/auth/login",
            formData
          );

        localStorage.setItem(
          "token",
          response.data.token
        );

        alert(
          "Login Successful 🎉"
        );

        navigate("/");
      } catch (error) {
        alert(
          error.response
            ?.data
            ?.message ||
            "Login Failed"
        );
      }
    };

  return (
    <div className="auth-page">
      <form
        className="auth-box"
        onSubmit={
          handleSubmit
        }
      >
        <h1>
          Welcome Back 👋
        </h1>

        <p>
          Login to your
          account
        </p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          required
        />

        <button
          type="submit"
        >
          Login
        </button>

        <span>
          Don’t have an
          account?
          <button
            type="button"
            className="link-btn"
            onClick={() =>
              navigate(
                "/register"
              )
            }
          >
            Register
          </button>
        </span>
      </form>
    </div>
  );
}

export default Login;