const { Sequelize } = require('sequelize')

const dbConnection = {
    sequelize: new Sequelize({
        username: process.env.DB_USER_NAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql'
    }),
    checkConnection: async () => {
        try {
            await dbConnection.sequelize.authenticate();
            console.log('DB connection Success')
        } catch (err) {
            console.log('DB connection failed', err)
        }
    }
}

module.exports = dbConnection