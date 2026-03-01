const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const multer = require("multer");
const { readdir } = require('fs/promises');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Multer disk storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/files/tmp/uploads/'); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});


const maxSize = 1 * 1000 * 1000 * 1000 * 1000; // 1 GB in bytes

const upload = multer({ storage: storage });

async function getDirectories(dirPath) {
  try {
    const entries = await readdir(dirPath, { withFileTypes: true });
    const directories = entries
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);
    return directories;
  } catch (err) {
    console.error(`Error reading directory: ${err}`);
    throw err;
  }
}



app.get('/', (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post('/upload', upload.any("upload_files"), (req, res) => {
  console.log(req.files);
  if (req.files && req.files.length > 0) {
    res.status(200);
    res.send("File uploaded successfully!");
  } else {
    res.send("No file uploaded.");
  }
})

app.get('/files/:fileName', (req, res) => {
  const fileName = req.params.fileName;
  console.log(fileName);
  res.sendFile(fileName, {
    root: path.join(__dirname, 'public/files/tmp/uploads')
  }, (err) => {
    if (err) {
      console.error(err);
      res.status(404).send("File not found");
    } else {
      console.log("File sent successfully");
    }
  }
  )
})

app.get('/directories', async (req, res) => {
  try {
    const directories = await readdir(path.join(__dirname, 'public/files/tmp/uploads'));
    res.json(directories);
  } catch (err) {
    res.status(500).send("Error retrieving directories");
  }
});


app.listen(3000, () => {
  console.log("Server started on port 3000");
})
