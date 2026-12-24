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

async function getAllUsers() {
    try{
        const sql = "select *from user"
        const[rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function  getUserById(userId) {
    try{
        const sql = "select *from user where userId = ?"
        const[rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }catch(err){
        console.log("ERROR:", err)
    }
    
}

async function getUserByEmail(email) {
  try{
    const sql = "select *from user where email = ?"
    const [rows] = await db.execute(sql, [email])
    return rows[0] || null
  } catch(err){
    console.log("ERROR:", err)
  }
    
}

async function createUser(name, email, password, phone,
designation, role){
    try{
        const sql = "insert into User(name, email, password, phone, designation, role) values(?, ?, ?, ?, ?, ?)"
        const [rows] =  await db.execute(sql, [name,email, password, phone, designation, role])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  updateUser(userId, name, phone, designation){
    try{
        const sql = "update user set name = ?, phone = ?, designation = ? where userId = ?"
        const [rows] =  await db.execute(sql, [name, phone, designation, userId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  updateUserStatus(userId, status){
    try{
        const sql = "update user set status = ? where userId = ?"
        const [rows] =  await db.execute(sql, [status, userId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function  deleteUser(userId){
    try{
        const sql = "delete from user where userId = ?"
        const [rows] =  await db.execute(sql, [userId])
        return rows.affectedRows
    }catch(err){
        console.log("ERROR: ", err)
        return 0;
    }
}

async function main(){
    try{

        // const users = await getAllUsers()
        // console.log(users)

        // const userId = 1
        // const users = await getUserById(userId)
       
        // if (users != null)
        //    console.log("Found:", users)
        // else
        //    console.log("User Not Found")

        //  const email = "priya@gmail.com"
        // const users = await getUserByEmail(email)
       
        // if (users != null)
        //    console.log("Found:", users)
        // else
        //    console.log("User Not Found")

//         const name = "Malfoy"
//         const email = "malfoy@gmail.com"
//         const password = "malfoy123"
//         const phone = "990878849087"
//         const designation = "Instructor"
//         const role = "Admin"
//         const users = await createUser(name, email, password, phone,
// designation, role)

//             console.log(users)
//             if (users > 0) {
//     console.log("Inserted successfully!", users)
// }


//   const name = "Hagrid"
//         const phone = "78849999"
//         const designation = "Developer"
        
//         const users = await updateUser(5,name, phone,
// designation)

//             console.log(users)
//             if (users > 0) {
//     console.log("Updated successfully!", users)
// } 

 
//         const userId = 4
//         const status = "Inactive"
        
//         const users = await updateUserStatus(userId, status)

//             console.log(users)
//             if (users > 0) {
//     console.log("Updated successfully!", users)
// }  

    const userId = 1
    const users = await deleteUser(userId)

            console.log(users)
            if (users > 0) {
    console.log("Deleted successfully!", users)
}       

    }catch(err){
        console.log("ERROR:", err)
    }finally{
        await db.end()
    }
}

main()

