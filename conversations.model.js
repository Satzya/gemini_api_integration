const { DataTypes } = require('sequelize')
const dbConnection = require('./dbConnection')

const conversations = dbConnection.sequelize.define('conversations', {
    conv_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    msgid: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    msgs: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
    {
        timestamps: false,
        freezeTableName: true
    }
);

module.exports = conversations