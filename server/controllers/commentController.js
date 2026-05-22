import Comment from "../models/Comment.js";

// ADD COMMENT
export const addComment =
  async (req, res) => {
    try {
      const { text } =
        req.body;

      const {
        postId,
      } = req.params;

      const comment =
        await Comment.create(
          {
            text,

            user:
              req.user.id,

            post:
              postId,
          }
        );

      res.status(201).json({
        message:
          "Comment added successfully",

        comment,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

// GET COMMENTS
export const getComments =
  async (req, res) => {
    try {
      const {
        postId,
      } = req.params;

      const comments =
        await Comment.find(
          {
            post:
              postId,
          }
        )
          .populate(
            "user",
            "name email"
          )
          .sort({
            createdAt:
              -1,
          });

      res.status(200).json(
        comments
      );
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };