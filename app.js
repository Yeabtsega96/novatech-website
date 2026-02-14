const express = require('express');

const app = express();

// ejs view engine
app.set('view engine', 'ejs');
// set static folder
app.use(express.static('public'));
app.listen(8080, () => {
  console.log("Server is running on http://localhost:8080");
})

app.get('/', (req, res) => {
  res.render('index');
})

app.get('/about', (req, res) => {
  res.render('about');
})

app.get('/contact-me', (req, res) => {
  res.render('contact-me');
})

app.use((req, res) => {
  res.status(404).render('404');
})