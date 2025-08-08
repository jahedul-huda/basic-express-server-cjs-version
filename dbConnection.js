const mongoose = require('mongoose')

const dbConnection = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI, {
			dbName: process.env.DB_NAME,
		})
		console.log('Database connected successfully')
	} catch (error) {
		console.error(`Database connection error: ${error}`)
		process.exit(1) // Terminate the process if an error occurs
	}
}

module.exports = { dbConnection }
