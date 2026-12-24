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

async function  getAllModules() {
    try{
        const sql = "select *from modules"
        const[rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function  getModulesByCourse(courseId) {
    try{
        const sql = "select *from modules where courseId = ?"
        const[rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function  getModuleById(moduleId) {
    try{
        const sql = "select *from modules where moduleId = ?"
        const[rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }catch(err){
        console.log("ERROR:", err)
    }
    
}


async function createModule(courseId, moduleName,
description, plannedHours){
    try{
        const sql = "INSERT INTO modules (courseId, moduleName, description, plannedHours) values(?, ?, ?, ? )"
        const [rows] =  await db.execute(sql, [courseId, moduleName, description, plannedHours])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function   updateModule(moduleId, moduleName,
description, plannedHours){
    try{
        const sql = "update modules set moduleName = ?, description = ?, plannedHours = ?  where moduleId = ?"
        const [rows] =  await db.execute(sql, [moduleName, description, plannedHours, moduleId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  updateModuleStatus(moduleId, status)
{
    try{
        const sql = "update modules set status = ? where moduleId = ?"
        const [rows] =  await db.execute(sql, [status, moduleId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  deleteModule(moduleId){
    try{
        const sql = "delete from modules where moduleId = ?"
        const [rows] =  await db.execute(sql, [moduleId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function main(){
    try{

        // const modules = await  getAllModules()
        // console.log(modules)

        // const moduleId = 7
        // const modules = await getModuleById(moduleId)
        // if (modules != null)
        //    console.log("Found:", modules)
        // else
        //    console.log("module Not Found")

        // const courseId = 4
        // const modules = await getModulesByCourse(courseId)
        // if (modules != null)
        //    console.log("Found:", modules)
        // else
        //    console.log("module Not Found")

//         const courseId  = 4
//         const moduleName = "Advanced java"
//         const description = "oop concepts"
//         const  plannedHours = "90"
       
//         const modules = await  createModule(courseId, moduleName,
// description, plannedHours)

//             console.log(modules)
//             if (modules > 0) {
//     console.log("Inserted successfully!", modules)
// }

//          const moduleId = 14
//         const moduleName = "Agentic Ai"
//         const description = "python, model training"
//       const  plannedHours = "1000"
        
//         const modules = await updateModule(moduleId, moduleName,
// description, plannedHours)
//             console.log(modules)
//             if (modules  > 0) {
//     console.log("Updated successfully!",modules )
// } 

//         const moduleId = 8
//         const status = "Inactive"
        
//         const modules = await updateModuleStatus(moduleId, status)

//             console.log(modules)
//             if (modules > 0) {
//     console.log("Updated successfully!", modules)
// }  

const moduleId = 14
    const modules = await deleteModule(moduleId)

            console.log(modules)
            if (modules > 0) {
    console.log("Deleted successfully!", modules)
}       



        }finally{
        await db.end()
    }
}

main()