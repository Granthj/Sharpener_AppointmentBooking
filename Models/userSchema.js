const db = require('../Utils/db');
const {DataTypes} = require('sequelize');

const userSchema = db.define('Users',{

    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    userName:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phoneNumber:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
module.exports = userSchema;