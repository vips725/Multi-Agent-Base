import express from "express"
import { agent } from "../controllers/agent.controller.js"
import multer from "../config/multer.js"
import { bucket } from "../utils/uploadToS3.js"

const router=express.Router()

router.post("/chat",multer.single("file"),agent)

// serves generated images, PPTs and PDFs
router.get("/files/:name",async (req,res)=>{
    const [file]=await bucket().find({filename:req.params.name}).toArray()
    if(!file) return res.status(404).json({message:"file not found"})
    res.type(file.metadata.contentType)
    bucket().openDownloadStream(file._id).on("error",()=>res.destroy()).pipe(res)
})

export default router
