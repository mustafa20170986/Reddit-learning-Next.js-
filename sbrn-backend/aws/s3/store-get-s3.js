import { s3Client } from "./createbucket.js";
import{GetObjectCommand,PutObjectCommand} from "@aws-sdk/client-s3"
import multer from "multer"
import express from "express"

const app=express()
const  upload=multer({storage:multer.memoryStorage()})
//multer hold the file as buffer in the memory(ram) untill the 
//bucket is ready . then uplaod to the bucket and get free
const bucketname= 'emu-bucket'

app.post("/upload-image",upload.single('image'),async(req,res)=>{
    try{
const file =req.file 
if(!file){
    console.log("upload type is not file")
}
await s3Client.send(new PutObjectCommand({
    Bucket: bucketname,
    Key: "emu uploaded an image",
    Body:file.buffer, //read file as buffer 
    ContentType:file.mimetype //content type for better compression
}))
res.status(200).json({ message: "Upload successful!" });
    }catch(error){
        console.log(error.message)
    }
})
app.get("/get-image/:key",async(req,res)=>{
    try{
const response=await s3Client.send(new GetObjectCommand({
    Bucket: bucketname,
    Key: req.params.key
}))
res.setHeader('ContentType',response.ContentType)
response.Body.pipe(res)
    }catch(error){
        console.log(error.message)
    }
})
app.listen('2017',()=>{
console.log("app is listening")
})


//while retrving use this 
//http://localhost:2017/get-image/emu%20uploaded%20an%20image
//or u can use ai according to your key for image params 

//wiule uploading in the s3 bucket u need 
//Bucket-> data goes on thatt bucket 
//Key-> for idententification consistency.u can use datenow 
//Body-> to specify resource 
//ContentType-> to specify resourceType 