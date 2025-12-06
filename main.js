// 1

// const fs = require("node:fs")
// const path = require("node:path")
// const filePath = path.resolve("./big.txt")

// const readStream = fs.createReadStream(filePath, {encoding:"utf-8"})
// readStream.on("data" , (chunk)=>{
//     console.log(chunk);
//     ;

// })

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2

// const fs = require("node:fs")
// const path = require("node:path")
// const srcPath = path.resolve("./source.txt")
// const destPath = path.resolve("./dest.txt")

// const readStream = fs.createReadStream(srcPath, {encoding:"utf-8"})
// const writeStream = fs.createWriteStream(destPath, {encoding:"utf-8"})

// readStream.pipe(writeStream);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 3

// const fs = require("node:fs")
// const path = require("node:path")
// const {createGzip} = require("node:zlib")
// const srcPath = path.resolve("./data.txt")
// const destPath = path.resolve("./data.txt.gz")
// const zip = createGzip();

// const readStream = fs.createReadStream(srcPath, {encoding:"utf-8"})

// const writeStream = fs.createWriteStream(destPath, {encoding:"utf-8"})

// readStream.pipe(zip).pipe(writeStream);

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 1

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.resolve("./users.json");
// const port = 3000;

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// function writeUsers(users) {
//   fs.writeFileSync(filePath, JSON.stringify(users));
// }

// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (method === "POST" && url === "/user") {
//     let body = "";
//     req.on("data", (chunk) => (body += chunk));
//     req.on("end", () => {
//       let input;

//       input = JSON.parse(body);
//       const {email} = input;

//       const users = readUsers();

//       const emailExists = users.some((u) => u.email === email);
//       if (emailExists) {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         return res.end(JSON.stringify({ message: "Email already exists." }));
//       }

//       users.push(input);

//       writeUsers(users);

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User added successfully." }));
//     });

//     return;
//   }
// });

// server.listen(port, () => {
//   console.log(`Server running at ${port}`);
// });

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.resolve("./users.json");
// const port = 3000;

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// function writeUsers(users) {
//   fs.writeFileSync(filePath, JSON.stringify(users));
// }

// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (method === "PATCH") {
//     let flag = false;
//     const users = readUsers();
//     let user ;
//     const [,u,n] = url.split('/');
//     const id = Number(n);

//     for (let i = 0; i < users.length; i++) {

//       if (id === users[i].id) {
//         flag = true;
//         user = users[i];
//         break;
//       }

//     }

//     if (flag == false) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found." }));
//     }

//     let body = "";
//     req.on("data", (chunk) => (body += chunk));
//     req.on("end", () => {
//       let update;

//       update = JSON.parse(body);
//       const { name, age, email } = update;

//       if (name !== undefined) user.name = name;
//       if (age !== undefined) user.age = age;
//       if (email !== undefined) user.email = email;

//       writeUsers(users);

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User updated successfully." }));
//     });

//     return;
//   }
// });

// server.listen(port, () => {
//   console.log(`Server running at ${port}`);
// });

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 3

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.resolve("./users.json");
// const port = 3000;

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// function writeUsers(users) {
//   fs.writeFileSync(filePath, JSON.stringify(users));
// }

// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (method === "DELETE") {
//     let flag = false;
//     const users = readUsers();
//     let index ;
//     const [,u,n] = url.split('/');
//     const id = Number(n);

//     for (let i = 0; i < users.length; i++) {

//       if (id === users[i].id) {
//         flag = true;
//         index = i;
//         break;
//       }

//     }

//     if (flag == false) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found." }));
//     }

//      users.splice(index, 1);

//      writeUsers(users);

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User deleted successfully." }));
//       return;
//     }});

// server.listen(port, () => {
//   console.log(`Server running at ${port}`);
// });

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 4

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.resolve("./users.json");
// const port = 3000;

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (method === "GET" && url === "/users") {

//     users = readUsers();
//     return res.end(JSON.stringify(users));

//    } });

// server.listen(port, () => {
//   console.log(`Server running at ${port}`);
// });

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 5

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.resolve("./users.json");
// const port = 3000;

// function readUsers() {
//   const data = fs.readFileSync(filePath, "utf8");
//   return JSON.parse(data);
// }

// const server = http.createServer((req, res) => {
//   const { method, url } = req;

//   if (method === "GET") {
//     let flag = false;
//     const users = readUsers();
//     let user ;
//     const [,u,n] = url.split('/');
//     const id = Number(n);

//     for (let i = 0; i < users.length; i++) {

//       if (id === users[i].id) {
//         flag = true;
//         user = users[i];
//         break;
//       }

//     }

//     if (flag == false) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User ID not found." }));
//     }

//     res.end(JSON.stringify(user))

// }})

// server.listen(port, () => {
//   console.log(`Server running at ${port}`);
// });

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 1

// Event loop: it is the loop which allow the node to handle async operations on single-thread by reordering the events according
// to its specific prority system

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 2

// Libuv: it is in C and C++ that helps the node to act as a multi-thread while being single-thread by handling the blocking
// opreations using its virtual threads

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 3

// It handles it by using the event loop and the libuv as when a blocking opreation is executed it is handed to the libuv to handle
// and prevent blocking and ordered to be executed by the event loop

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 4

// Call stack : where the function is executed sync
// Event queue : where the aync functions wait to be done and moved to the call stack to be executed
// Event loop : it is the mechanism that joins the stack and the queue by moving the functions when finished to the call stack

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 5 

// They are the virtual threads managed by the libuv to handle the blocking operations
// Size set by UV_THREADPOOL_SIZE its default is 4 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// 6

// Handles the Non-blocking by exeuting them sync by the call stack and the blocking by handing it to the queue until finished
// to prevent them from blocking the rest of the code and this proccess is handled by the event loop according to its prority 
// system 

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
