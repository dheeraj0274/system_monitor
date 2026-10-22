import express from "express"
import cors from 'cors'
const PORT =5001

const app = express()


const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://YOUR-ACTUAL-PROJECT.vercel.app",
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
  })
);


app.get('/',(req,res)=>{
    res.send("System monitor noedjs is running")

})

app.get('/metrics',async (req,res)=>{
    try {
        const python_res = await fetch('http://127.0.0.1:5000/metrics')
       
        if(!python_res.ok) return res.status(503).json({success:false , message:"Python api failed"})
         res.status(200).json({success:true , data:await python_res.json()})  
        
        
    } catch (error) {
        console.log(error)
        res.status(503).json({success:false , message:"python service unavailable", error:error})
        
    }
})

app.listen(5001, "127.0.0.1", () => {
  console.log("SysPulse local agent running on 127.0.0.1:5001");
});