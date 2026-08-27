import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Student=sequelize.define('Student',{
id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
name:{type:DataTypes.STRING(255),allowNull:false},
email:{type:DataTypes.STRING(255),allowNull:false,unique:true},
password:{type:DataTypes.STRING(255),allowNull:false},
},{timestamps:true});

export default Student;