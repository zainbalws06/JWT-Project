const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
const MONGO_URL = process.env.MONGO_URL;
const PORT = process.env.PORT || 8080;
const authRoutes = require("./routes/authRoutes");
// middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// view engine
app.set("view engine", "ejs");

// database connection
mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
  })
  .then((result) =>
    app.listen(PORT, () => {
      console.log(
        "connection to db successful and listening to localhost:8080"
      );
    })
  )
  .catch((err) => console.log(err));

// routes
app.get("/", (req, res) => res.render("home"));
app.get("/smoothies", (req, res) => res.render("smoothies"));
app.use(authRoutes);
