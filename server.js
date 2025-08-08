// server.js (CommonJS version)

const app = require('./app')
const { dbConnection } = require('./dbConnection')

const startServer = async () => {
	try {
		await dbConnection() // db will connect first then server will start
		app.listen(process.env.PORT, () => {
			console.log(`Server running on port ${process.env.PORT}`)
		})
	} catch (error) {
		console.error(error)
		process.exit(1) // Terminate the process if an error occurs
	}
}

startServer()
