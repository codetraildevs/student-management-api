import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
const Course=sequelize.define('Course',{
  id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true,allowNull:false},
  title:{type:DataTypes.STRING(255),allowNull:false},
  code:{type:DataTypes.STRING(20),allowNull:false,unique:true},
  credeits:{type:DataTypes.INTEGER(5),allowNull:false},
},{timestamps:true});

  export default Course;