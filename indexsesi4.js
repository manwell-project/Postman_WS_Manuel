const express = require('express');
const app = express();


app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hello World');
});
app.post('/json', (req, res) => {
  if (req.header('Content-Type') !== 'application/json') {
    return res.status(400).json({ "errorMessage": 'Format tidak sesuai' });
  }


  return res.status(200).json({
    "success": 'Data diterima',
    "data": req.body
  });
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
