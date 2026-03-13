import {CreateBucketCommand,S3Client} from "@aws-sdk/client-s3"

//credentials for connecting to our aws 
export const s3Client=new S3Client({//this line create the s3cllient object using s3 instance 
region: "us-east-1",
  endpoint: "http://localhost:4566", // Points to your LocalStack Docker container
  credentials: {
    accessKeyId: "test",
    secretAccessKey: "test",
  },
  forcePathStyle: true, // Required for LocalStack S3 to work correctly
})

//we will  create the logic for creating a new s3bucket 
export const createBucket=async(bucketName)=>{
    try{
      //send request to aws s3 bucket server for creating new bucket 
      ///using createBucketCommand to create New bucket using cli 
        const data= await s3Client.send(new CreateBucketCommand({Bucket:bucketName}))
        console.log("bucket created",data.Location)
    }catch(error){
        console.log("error creating bucket",error)
    }
}
createBucket("emu-bucket")
//recalll the fucntionn and envoquked the name 