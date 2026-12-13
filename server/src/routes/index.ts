import { Router } from "express";

const router= Router();

 router.get("/api/v1",(req,res)=>{
    res.send({
        success:true,
        message: "Backend running successfully"
    })
 })
 export default router