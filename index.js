const express = require('express');
const mongobdConfig=require("./dbConfig/mongobdConfig")
const  route  = require('./route');
const app = express()
const port = 5000


mongobdConfig()

app.use(express.json())
app.use(route)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})