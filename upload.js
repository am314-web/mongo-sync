const { MongoClient, GridFSBucket } = require("mongodb");
const fs = require("fs");
const path = require("path");

const uri = "mongodb+srv://alokmaurya2405_db_user:9Ee5jG4WpUtYb1IA@cluster0.mo9x2js.mongodb.net/";  // 🔥 paste your MongoDB URI
const folderPath = "./myFolder";

async function uploadFolder() {
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db("fileDB");
  const bucket = new GridFSBucket(db);

  const files = fs.readdirSync(folderPath);

  for (let file of files) {
    const filePath = path.join(folderPath, file);

    const uploadStream = bucket.openUploadStream(file);
    fs.createReadStream(filePath).pipe(uploadStream);

    console.log("Uploaded:", file);
  }

  console.log("Upload complete ✅");
}

uploadFolder();