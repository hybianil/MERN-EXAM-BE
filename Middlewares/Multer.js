import express from "express";
import cors from "cors";
import multer from "multer";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage: storage });

let recipes = [];

app.post("/recipes", upload.single("image"), (req, res) => {
  const { title, description, ingredients, steps, author } = req.body;
  const image = req.file ? req.file.filename : null;

  const recipe = {
    id: recipes.length + 1,
    title,
    description,
    ingredients,
    steps,
    author,
    image,
  };

  recipes.push(recipe);
  res.json({ message: "Recipe created!", recipe });
});


app.get("/recipes", (req, res) => {
  res.json(recipes);
});


app.get("/recipes/:id", (req, res) => {
  const recipe = recipes.find((r) => r.id == req.params.id);
  if (!recipe) return res.status(404).json({ message: "Recipe not found" });
  res.json(recipe);
});


app.put("/recipes/:id", upload.single("image"), (req, res) => {
  const recipe = recipes.find((r) => r.id == req.params.id);
  if (!recipe) return res.status(404).json({ message: "Recipe not found" });

  const { title, description, ingredients, steps, author } = req.body;
  recipe.title = title || recipe.title;
  recipe.description = description || recipe.description;
  recipe.ingredients = ingredients || recipe.ingredients;
  recipe.steps = steps || recipe.steps;
  recipe.author = author || recipe.author;
  if (req.file) recipe.image = req.file.filename;

  res.json({ message: "Recipe updated!", recipe });
});


app.delete("/recipes/:id", (req, res) => {
  const index = recipes.findIndex((r) => r.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Recipe not found" });

  recipes.splice(index, 1);
  res.json({ message: "Recipe deleted!" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
