import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Mark=sequelize.define('Mark',{
    id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true},
    score:{type:DataTypes.FLOAT,allowNull:false},
},{timestamps:true});


export default Mark;