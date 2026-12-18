const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let posts = [
  { id: 1, name: "Hello Mini-Twitter", content: "This is the first post on our API.", createdAt: new Date().toISOString() },
  { id: 2, name: "Express is fun", content: "Building REST endpoints with Node.js and Express.", createdAt: new Date().toISOString() },
];

let comments = [
  { id: 1, postId: 1, comment: "Welcome everyone!" },
  { id: 2, postId: 1, comment: "Nice first post." },
];

let nextPostId = 3;
let nextCommentId = 3;

function findPost(req, res, next) {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: "Post not found" });
  req.post = post;
  next();
}

app.get("/", (req, res) => {
  res.send("Mini-Twitter API is running");
});

app.get("/posts", (req, res) => {
  const { sortBy, order } = req.query;
  let result = [...posts];
  if (sortBy === "date") {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    if (order === "desc") result.reverse();
  }
  res.json(result);
});

app.get("/posts/:id", findPost, (req, res) => {
  res.json(req.post);
});

app.post("/posts", (req, res) => {
  const { name, content } = req.body;
  if (!name || !content) {
    return res.status(400).json({ error: "name and content are required" });
  }
  const post = { id: nextPostId++, name, content, createdAt: new Date().toISOString() };
  posts.push(post);
  res.status(201).json(post);
});

app.put("/posts/:id", findPost, (req, res) => {
  const { name, content } = req.body;
  if (name !== undefined) req.post.name = name;
  if (content !== undefined) req.post.content = content;
  res.json(req.post);
});

app.delete("/posts/:id", findPost, (req, res) => {
  posts = posts.filter((p) => p.id !== req.post.id);
  comments = comments.filter((c) => c.postId !== req.post.id);
  res.json({ message: "Post deleted", post: req.post });
});

app.get("/posts/:id/comments", findPost, (req, res) => {
  res.json(comments.filter((c) => c.postId === req.post.id));
});

app.post("/posts/:id/comments", findPost, (req, res) => {
  const { comment } = req.body;
  if (!comment) return res.status(400).json({ error: "comment is required" });
  const newComment = { id: nextCommentId++, postId: req.post.id, comment };
  comments.push(newComment);
  res.status(201).json(newComment);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Mini-Twitter API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
