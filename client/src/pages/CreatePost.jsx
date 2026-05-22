import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePost() {
  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({
      title: "",
      content: "",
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
        const token =
          localStorage.getItem(
            "token"
          );

        await API.post(
          "/posts",
          formData,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        alert(
          "Post Created 🎉"
        );

        navigate("/");
      } catch (error) {
        console.log(
          error.response
        );

        alert(
          error.response
            ?.data
            ?.message ||
            "Failed to create post"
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
          Create Blog ✍️
        </h1>

        <p>
          Share your
          thoughts with
          the world
        </p>

        <input
          type="text"
          name="title"
          placeholder="Post Title"
          onChange={
            handleChange
          }
          required
        />

        <textarea
          className="blog-textarea"
          name="content"
          placeholder="Write blog..."
          rows="6"
          onChange={
            handleChange
          }
          required
        />

        <button
          type="submit"
        >
          Publish Post 🚀
        </button>
      </form>
    </div>
  );
}

export default CreatePost;