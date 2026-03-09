const { DataTypes } = require('sequelize');

module.exports = model;

function model(sequelize) {
    const attributes = {
        userId: {
            type: DataTypes.INTERGER,
            allowNull: false,
            Reference: {
                model: 'user',
                key: 'id'
            }
        },
        actionType: { type: DataTypes.STRING, allowNull : false},
        actionDetails:{type: DataTypes.TEXT, allowNull: true},
        timestamp: {type: DataTypes.DATE, defaultValue: DataTypes.NOW},
        ipAddress: { type: DataTypes.STRING, allowNull: false },
        browserInfo: { type: DataTypes.STRING, allowNull: false },
    };
    const options = {
        timestamp: false
    };
    
    return sequelize.define('ActivityLog', attributes, options);

}