const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            connectionLimit: 10,
            waitForConnections: true
})

async function  getAllCourses() {
    try{
        const sql = "select *from course"
        const[rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function getCourseById(courseId) {
    try{
        const sql = "select *from course where courseId = ?"
        const[rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function createCourse(courseName, description, startDate,
endDate, totalPlannedHours){
    try{
        const sql = "insert into course(courseName, description, startDate,endDate, totalPlannedHours) values(?, ?, ?, ?, ?)"
        const [rows] =  await db.execute(sql, [courseName, description, startDate,
endDate, totalPlannedHours])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function   updateCourse(courseId, courseName, description,
startDate, endDate, totalPlannedHours){
    try{
        const sql = "update course set courseName = ?, description = ?, startDate = ?, endDate = ?, totalPlannedHours = ?  where courseId = ?"
        const [rows] =  await db.execute(sql, [courseName, description,
startDate, endDate, totalPlannedHours, courseId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  updateCourseStatus(courseId, status){
    try{
        const sql = "update course set status = ? where courseId = ?"
        const [rows] =  await db.execute(sql, [status, courseId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function   deleteCourse(courseId){
    try{
        const sql = "delete from course where courseId = ?"
        const [rows] =  await db.execute(sql, [courseId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  getCoursesByStatus(status){
    try{
        const sql = "select *from course where status = ?"
        const [rows] =  await db.execute(sql, [status])
        return rows || null
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function main(){
    try{

        // const courses = await  getAllCourses()
        // console.log(courses)

        // const courseId = 1
        // const course = await getCourseById(courseId)
       
        // if (course != null)
        //    console.log("Found:", course)
        // else
        //    console.log("User Not Found")


//         const courseName = "Agentic Ai"
//         const description = "Python, model learning"
//         const startDate = "2026-05-01"
//         const endDate = "2026-05-05"
//         const  totalPlannedHours = "260"
       
//         const courses = await  createCourse(courseName, description, startDate,
// endDate, totalPlannedHours)

//             console.log(courses)
//             if (courses > 0) {
//     console.log("Inserted successfully!", courses)
// }

//          const courseId = 2
//         const courseName = "Genetic Ai"
//         const description = "python, model training"
//         const startDate = "2026-01-01"
//          const endDate = "2026-07-05"
//       const  totalPlannedHours = "280"
        
//         const courses = await updateCourse(courseId, courseName, description,
// startDate, endDate, totalPlannedHours)
//             console.log(courses )
//             if (courses  > 0) {
//     console.log("Updated successfully!",courses )
// } 

//         const courseId = 4
//         const status = "Inactive"
        
//         const courses = await updateCourseStatus(courseId, status)

//             console.log(courses)
//             if (courses > 0) {
//     console.log("Updated successfully!", courses)
// }  


// const courseId = 1
//     const courses = await deleteCourse(courseId)

//             console.log(courses)
//             if (courses > 0) {
//     console.log("Deleted successfully!", courses)
// }       

const status ='Inactive' 
        const course = await getCoursesByStatus(status)
          if (course != null)
           console.log("Found:", course)
        else
           console.log("User Not Found")


         }catch(err){
        console.log("ERROR:", err)
    }finally{
        await db.end()
    }
}

main()