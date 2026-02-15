const express = require('express');
const app = express();// creating an instance of express application or server created by express framework4
app.get('/',(req,res)=>{
    res.send('Hi, I am Rajkishore.This is my first backend code using express framework');
})
app.get('/about',(req,res)=>{
    res.send('I am a software developer with a passion for learning and creating innovative solutions. I have experience in various programming languages and frameworks, and I enjoy working on both frontend and backend development projects. In my free time, I like to explore new technologies and contribute to open-source projects.');     
});
app.get('/menu',(req,res)=>{
    res.send("I am in menu page");});
app.listen(3000); // listen method is used to start the server and listen for incoming requests on a specific port, in this case, port 3000
