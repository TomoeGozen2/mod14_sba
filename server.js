import 'dotenv/config'
import express from 'express'
import connectDB from './config/db.js'

connectDB()

const app = express()

app.use(express.json())

app.get('/', (req,res) => {
    res.json({message: "The server is running. "})
});

const port = 3000

app.listen(port, () => console.log('server is running on port ' + port))