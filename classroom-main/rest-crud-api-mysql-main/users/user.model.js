const { DataTypes } = require('sequelize');

module.exports = model;

function model(sequelize) {
    const attributes = {
        classroon_id: { type: DataTypes.INTEGER, allowNull: false },
        room_number: { type: DataTypes.STRING, allowNull: false },
        building: { type: DataTypes.STRING, allowNull: false },
        capacity: { type: DataTypes.INTEGER, allowNull: false },
        has_projector: { type: DataTypes.BOOLEAN, allowNull: false },
        class_type: { type: DataTypes.ENUM('Regular', 'Lab', 'Art', 'Computer'), allowNull: false },

     
    };
    
    const options = {
        defaultScope: {
            attributes: { exclude: ['passwordHash'] }
        },
        scopes: {
            withHash: { attributes: {} }
        }
    };
    
    return sequelize.define('User', attributes, options);
}