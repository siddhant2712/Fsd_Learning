const fs = require('fs');
// fs.writeFile("./add.txt", "code is very good time pass", () => { });
fs.readFile("./add.txt", "utf-8", (err, result)=>{
  if(err){
    console.log("ERROR", err);
  }
  else{
    console.log(result);
  }
 })
 fs.appen