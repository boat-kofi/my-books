# My Books

My Books is a personal book review website where I share books I've read, along with summaries, ratings, and book covers.

## Features

- View a collection of books I've read.
- Read book summaries and ratings.
- Search for books by title.
- Sort books by rating.
- Display book covers using the Open Library API.
- Responsive design.

## Technologies Used

- Node.js
- Express.js
- EJS
- PostgreSQL
- Axios
- HTML & CSS
- Font Awesome
- Open Library Covers API

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
```

Navigate into the project directory.

```bash
cd my-books
```

### 2. Install Dependencies

Make sure Node.js and npm are installed.

Run:

```bash
npm install
```

### 3. Set Up PostgreSQL

1. Install PostgreSQL.
2. Create a database for the project.
3. Create a table to store book information.
4. Configure the PostgreSQL connection in `index.js`.
5. Add your books to the database.

### 4. Start the Server

Run:

```bash
node index.js
```

Alternatively, if you have Nodemon installed:

```bash
npx nodemon index.js
```

Open your browser and visit:

```text
http://localhost:3000
```

Use the port configured in `index.js` if it differs.

## Project Structure

my-books/
├── public/
│   └── css/
│       └── styles.css
├── views/
│   ├── partials/
│   │   ├── about.ejs
│   │   ├── footer.ejs
│   │   ├── header.ejs
│   │   └── home.ejs
│   ├── about.ejs
│   └── home.ejs
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md

## API Integration

This project uses the Open Library Covers API to retrieve book cover images using ISBN numbers.

API documentation:
https://openlibrary.org/dev/docs/api/covers

## About

This project was created as part of my web development learning journey. It combines my interest in reading with practical experience in backend development and database integration.
