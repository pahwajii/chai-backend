require('dotenv').config()
const express = require('express')
// import express from "express"// mostlyy used

const app = express()

const port = 3000
const github_data = {
  "login": "pahwajii",
  "id": 127213957,
  "node_id": "U_kgDOB5UhhQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/127213957?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/pahwajii",
  "html_url": "https://github.com/pahwajii",
  "followers_url": "https://api.github.com/users/pahwajii/followers",
  "following_url": "https://api.github.com/users/pahwajii/following{/other_user}",
  "gists_url": "https://api.github.com/users/pahwajii/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/pahwajii/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/pahwajii/subscriptions",
  "organizations_url": "https://api.github.com/users/pahwajii/orgs",
  "repos_url": "https://api.github.com/users/pahwajii/repos",
  "events_url": "https://api.github.com/users/pahwajii/events{/privacy}",
  "received_events_url": "https://api.github.com/users/pahwajii/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Lakshay Pahwa",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 6,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2023-03-07T13:22:36Z",
  "updated_at": "2025-08-18T14:15:58Z"
}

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

app.get('/github',(req,res)=>{
    res.json(github_data)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
