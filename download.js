const { MongoClient, GridFSBucket } = require("mongodb");
const fs = require("fs");
const path = require("path");

const uri = "mongodb+srv://alokmaurya2405_db_user:9Ee5jG4WpUtYb1IA@cluster0.mo9x2js.mongodb.net/";  // same URI
const downloadPath = "./localFolder";

async function downloadMissingFiles() {
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db("fileDB");
  const bucket = new GridFSBucket(db);

  // create folder if not exists
  if (!fs.existsSync(downloadPath)) {
    fs.mkdirSync(downloadPath);
  }

  // files in MongoDB
  const dbFiles = await db.collection("fs.files").find().toArray();

  // files in local system
  const localFiles = fs.readdirSync(downloadPath);

  for (let file of dbFiles) {
    if (!localFiles.includes(file.filename)) {
      console.log("Downloading:", file.filename);

      const downloadStream = bucket.openDownloadStreamByName(file.filename);
      const writeStream = fs.createWriteStream(
        path.join(downloadPath, file.filename)
      );

      downloadStream.pipe(writeStream);
    } else {
      console.log("Already exists:", file.filename);
    }
  }

  console.log("Download complete ✅");
}

downloadMissingFiles();