const express = require('express')
const app = express()
const port = process.env.PORT || 3000;
const cors = require('cors');

// Middleware to parse JSON bodies
app.use(cors());

const users = [
  { id: 'user1', name: 'John Doe', age: 30 },
  { id: 'user2', name: 'Jane Smith', age: 25 }
]

app.get('/', (req, res) => {
  res.send('AB Server is running!')
})

app.get('/users', (req, res) => {
  res.send(users);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
