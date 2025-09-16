const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Path where registration data will be stored
const dataPath = path.join(__dirname, 'data', 'registrations.txt');

// Middleware to parse form data and serve static files
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Handle form submission
app.post('/register', (req, res) => {
  const { username, movie } = req.body;
  const entry = `User: ${username}, Movie: ${movie}\n`;

  // Ensure the 'data' directory exists
  fs.mkdirSync(path.dirname(dataPath), { recursive: true });

  // Append the new entry to the registrations file
  fs.appendFileSync(dataPath, entry);

  console.log(`Saved entry: ${entry.trim()}`);
  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});