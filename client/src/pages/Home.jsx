import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import API from "../services/api";

function Home() {
  const navigate =
    useNavigate();

  const [posts,
    setPosts] =
    useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts =
    async () => {
      try {
        const response =
          await API.get(
            "/posts"
          );

        setPosts(
          response.data
        );
      } catch (error) {
        console.log(
          error
        );
      }
    };

  return (
    <div className="home">
      <nav className="navbar">
        <h1 className="logo">
          ✍️ BlogHub
        </h1>

        <div className="nav-buttons">
          <button
            onClick={() =>
              navigate(
                "/create-post"
              )
            }
          >
            Create Post
          </button>

          <button
            onClick={() =>
              navigate(
                "/login"
              )
            }
          >
            Login
          </button>
        </div>
      </nav>

      <section className="hero">
        <h1>
          Explore Amazing
          Blogs 🌍
        </h1>

        <p>
          Read blogs from
          creators and
          share your ideas
          with the world.
        </p>
      </section>

      <div className="posts-grid">
        {posts.length ===
        0 ? (
          <h2>
            No Blogs Yet
          </h2>
        ) : (
          posts.map(
            (post) => (
              <div
                key={
                  post._id
                }
                className="post-card"
              >
                <h2>
                  {
                    post.title
                  }
                </h2>

                <p>
                  {
                    post.content
                  }
                </p>

                <span>
                  By{" "}
                  {
                    post
                      ?.author
                      ?.name
                  }
                </span>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}

export default Home;