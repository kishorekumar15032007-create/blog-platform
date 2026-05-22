import Post from "../models/Post.js";

export const createPost =
  async (req, res) => {
    try {
      const {
        title,
        content,
      } = req.body;

      const newPost =
        await Post.create({
          title,
          content,
          user:
            req.user.id,
        });

      res.status(201).json({
        message:
          "Post created successfully",
        post: newPost,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

export const getPosts =
  async (req, res) => {
    try {
      const posts =
        await Post.find()
          .populate(
            "user",
            "name email"
          )
          .sort({
            createdAt:
              -1,
          });

      res.json(posts);
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };