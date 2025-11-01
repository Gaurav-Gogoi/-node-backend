require('dotenv').config()
const express = require('express')
const app = express()


app.get('/', (req,res) => {
    res.send('Hello World')
})
app.get('/twitter',(req,res) => {
    res.send('this is twitter page')
} )
app.get('/login', (req,res) => {
    res.send('<h1> hello this is login page </h1>')
})
app.get('/youtube', (req,res)  => {
    res.send('<h2>chai aur code </h2>')
})
app.listen(process.env.PORT, () => {
    console.log(`example app listen on port `);
    
})