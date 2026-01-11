import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let posts = [
  {
    id: 1,
    title: "First Blog Post",
    content: "This is my first blog post",
    date: new Date().toDateString(),
  },
];

// GET all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// CREATE post
app.post("/posts", (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.title,
    content: req.body.content,
    date: new Date().toDateString(),
  };
  posts.unshift(newPost);
  res.json(newPost);
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id !== Number(req.params.id));
  res.json({ success: true });
});

// UPDATE post
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);

  posts = posts.map(post =>
    post.id === id
      ? { ...post, title: req.body.title, content: req.body.content }
      : post
  );

  const updatedPost = posts.find(p => p.id === id);
  res.json(updatedPost);
});


app.listen(PORT, () => {
  console.log(`Backend running on ${PORT}`);
});
