const fs = require("fs");

// fs.writeFile("./fs-module/text.txt", "Hello World", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("File created");
//   }
// });

// fs.readFile("./fs-module/text.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(data);
//   }
// });

// fs.appendFile("./fs-module/text.txt", "\nWelcome Ashfaq", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Data added");
//   }
// });

// fs.unlink("./fs-module/file.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Deleted");
//   }
// });

// fs.rename("./fs-module/text.txt", "./fs-module/file.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Renamed");
//   }
// });

fs.access("./fs-module/text.txt", (err) => {
  if (err) {
    console.log("File not found");
  } else {
    console.log("File Exists");
  }
});
