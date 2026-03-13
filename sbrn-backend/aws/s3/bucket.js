import { PutObjectCommand,ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3Client } from "./createbucket.js";
const bucketname="emu-bucket" 

const uploadbucket=async()=>{
    //upload logic goes here 
    console.log(`uploading to bucket ${bucketname}...`)
    try{
        //logic for put objetc in bucket with PuObjectComand 
await s3Client.send(new PutObjectCommand({
    Bucket: bucketname,
    Key: "emu",
    Body:" i love you emu",
    ContentType: "text/plain"
}))

//logic for  get object 
//send request to uplaod object(list them)
const res=await s3Client.send(new ListObjectsV2Command({
    Bucket:bucketname
})) 
console.log("uploaded files are")
res.Contents?.forEach((file)=>{
console.log(`${file.Key}`)
})
    }catch(error){
        console.log(error.message)
    }
}
uploadbucket()
