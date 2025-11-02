require("dotenv").config();
const app=require('./app')
const connectDb=require("./db/db")


const Port=3000


connectDb();

app.listen(Port,()=>{
    console.log(`server is the started at ${Port}`);
    
})


