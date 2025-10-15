const express = require('express');
const app = express();
const PORT = 3000;

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello, ez a GET szerver működik!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
