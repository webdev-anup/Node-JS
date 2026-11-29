const express = require('express');
const app = express();
const post = 8080;

// Route with parameters
app.get('/user/:id/book/:bookId', (req, res) => {
  return res.send(`User ID: ${req.params.id}, Book ID: ${req.params.bookId}`);
});

app.listen(post, () => {
  console.log(`Server is listening on port ${post}`);
});