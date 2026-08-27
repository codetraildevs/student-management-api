import Student from "./Student.js";
import Course from "./course.js";
import  Mark from './mark.js'


//releation. student-marks,course-marks
Student.hasMany(Mark,{foreignKey:'studentId',onDelete:'CASCADE'});
Mark.belongsTo(Student,{foreignKey:'studentId'});


Course.hasMany(Mark,{foreignKey:'courseId',onDelete:'CASCADE'});
Mark.belongsTo(Course,{foreignKey:'courseId'});

export {Student,Course,Mark};