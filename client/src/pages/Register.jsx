import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({
      name: "",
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
        await API.post(
          "/auth/register",
          formData
        );

        alert(
          "Registration Successful 🎉"
        );

        navigate(
          "/login"
        );
      } catch (error) {
        alert(
          error.response
            ?.data
            ?.message ||
            "Registration Failed"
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
          Create Account 🚀
        </h1>

        <p>
          Join BlogHub
          today
        </p>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
          required
        />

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
          Register
        </button>

        <span>
          Already have
          an account?
          <button
            type="button"
            className="link-btn"
            onClick={() =>
              navigate(
                "/login"
              )
            }
          >
            Login
          </button>
        </span>
      </form>
    </div>
  );
}

export default Register;