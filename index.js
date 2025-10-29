//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import e from "express";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = e();
const port = 3000;
const correctPassword = "ILoveProgramming";
var userPassword = "";

app.listen(port, () => {
    console.log("Hosting now!");
    console.log(__dirname);
});

app.use(bodyParser.urlencoded({extends: true}));

app.get("/", (_, res) => {
    res.sendFile(__dirname + "/public/index.html");
    userPassword = "";
});

app.post("/check", (req, res) => {
    userPassword = req.body.password;

    if (userPassword == correctPassword){
        res.sendFile(__dirname + "/public/secret.html");
    }
    else{
        userPassword = "";
        res.sendFile(__dirname + "/public/index.html");
    }
});