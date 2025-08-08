const cors = require('cors')
const dotenv = require('dotenv')
const express = require('express')

const app = express()
dotenv.config({ path: './config/config.env' })

app.use(
	cors({
		origin: [process.env.FRONTEND_URL],
		methods: ['GET', 'POST', 'PUT', 'DELETE'],
		credentials: true,
	})
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

module.exports = app
