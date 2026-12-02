import 'dotenv/config'
import { app } from './app.js'
import connectDB from './db/index.js'



connectDB()
    .then(()=>{

        const server=app.listen(process.env.PORT || 8000,()=>{
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
            
        })

        server.on('error',(error)=>{
            console.error("Server Error: ",error);
            throw error;
        })
    })
    .catch((err)=>{
        console.log("MongoDB connection failed !!!",err);
    })


