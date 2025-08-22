require('dotenv').config()
const express = require('express')
// import express from "express"// mostlyy used

const app = express()

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')// mtlb ham response me ye send kardenge 
})
app.get('/twitter',(req,res)=>{//meaning we want to get at /twitter
    res.send('pahwajii')
})
app.get('/login',(req,res)=>{
    res.send(
        '<h1>please login at pahwaji.net</h1>'
    )
})
//hamne changes to kardiye the lekin hame applicayion me nahi dikh rhe the iske liye hame baar baar restart krna padega apne serve r ko jssse hame output mil jaye with all changes
app.get('/youtube',(req,res)=>{
    res.send("<h2>welcome to chai aur code</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
