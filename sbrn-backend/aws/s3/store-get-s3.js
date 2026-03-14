import { s3Client } from "./createbucket.js";
import{GetObjectCommand,PutObjectCommand,ListObjectsV2Command,DeleteObjectCommand} from "@aws-sdk/client-s3"
import{getSignedUrl} from '@aws-sdk/s3-request-presigner'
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

//list object 
app.get("/get-all-pic",async(req,res)=>{
    try{
const getimage=await s3Client.send(new ListObjectsV2Command({
    Bucket: bucketname
}))
//this get image will retrun an massive data  .there are so many things
// you may not need .so we directly acessing the contents 
//not there can be no contents in the bucket . there fore 
//we are using conditonals ? .. so if no content it 
//will retrun an empty list 
//else it will iterate through the list of files and show 
//file key and size
const list=getimage.Contents?.map(file=>({
key:file.Key,
size:file.Size,
lastModified: file.LastModified
})
) || []

res.status(200).json({
    count:list.length,
    files:list
})

    }catch(error){
        console.log(error.message)
    }
})
//route to delete pic 
app.delete("/del-pic/:key",async(req,res)=>{
    try{
        //delete acccording to the key params 
        await s3Client.send(new DeleteObjectCommand({
            Bucket:bucketname,
            Key:req.params.key
        }))
res.status(200).json({message:"deleted"})
    }catch(error){
        console.log(error.message)
    }
})

//get url 
app.get("/get-url/:key",async(req,res)=>{
    try{
        //first we are getting the image 
 const command= new  GetObjectCommand({
            Bucket: bucketname,
            Key:req.params.key,
            //better for browser tounderstand that its an image 
            /// so while we paste it on the browser it will directly 
            // show the image 
            ResponseContentType: "image/jpeg"
 })
//signing   the url
const url=await getSignedUrl(s3Client,command)

res.status(200).json({
    message:" link generate success",
    link: url
})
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