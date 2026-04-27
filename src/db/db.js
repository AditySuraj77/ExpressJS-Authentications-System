const mongoose = require('mongoose');


async function connectDB(){
    try {
        await mongoose.connect("mongodb://localhost:27017/AuthenticationSystem");
        console.log("Database Connected Successfully");
    } catch (error) {
        console.log("Error in Connecting Database", error);
    }   

}

module.exports = connectDB;