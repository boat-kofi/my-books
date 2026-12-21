import express from "express";
import pg from "pg";
import axios from "axios";

const app = express();
const PORT = 3000;

// Connecting Database
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "book",
  password: "0593813070Q@p",
  port: 5432,
});

db.connect();

// Initialize Body Parser
app.use(express.urlencoded({ extended: true }));

// Make public folder static
app.use(express.static("public"));

// Getting request for the user
app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM book");
    const books = result.rows;
    res.render("home.ejs", {
      books,
      number: books.length,
      notFound: books.length === 0,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error retrieving books");
  }
});

// newest request
app.get("/newest", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM book ORDER by id DESC");
    const books = result.rows;
    res.render("home.ejs", {
      books,
      number: books.length,
      notFound: books.length === 0,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error retrieving books");
  }
});

// rating request
app.get("/rating", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM book ORDER by rating DESC");
    const books = result.rows;
    res.render("home.ejs", {
      books,
      number: books.length,
      notFound: books.length === 0,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error retrieving books");
  }
});

app.post("/submit", async (req, res) => {
  try {
    const book = req.body.book;
    const result = await db.query(
      "SELECT * FROM book WHERE title ILIKE '%' || $1 || '%';",
      [book],
    );
    const books = result.rows;
    res.render("home.ejs", {
      books,
      number: books.length,
      notFound: books.length === 0,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error retrieving books");
  }
});

// About page
app.get("/about", (req, res) => {
  res.render("about.ejs");
});

// getiing the image for the page
app.get("/cover/:isbn", async (req, res) => {
  const isbn = req.params.isbn;
  try {
    const response = await axios.get(
      `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`,
      {
        responseType: "arraybuffer",
      },
    );
    res.type("jpg").send(response.data);
  } catch (error) {
    if (error.response?.status === 404) {
      console.log("Book cover not found");

      return res.status(404).send("COver not found");
    }
    console.error("Cover request failed:", error.message);
    res.status(502).send("Unable to retrieve cover");
  }
});

// Local hosting the web server
app.listen(PORT, () => {
  console.log(`Server running on https://localhost:${PORT}`);
});
