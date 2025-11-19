const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/tasks', (req, res) => {
  res.send([
      {
        id: 1,
        title: 'Read a book',
        status: 'pending'
      },
      {
        id: 2,
        title: 'Sleep',
        status: 'done'
      }
    ])
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})