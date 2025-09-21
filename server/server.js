const myhttp= require('http');
require("dotenv").config();
const myfs=require('fs');
const mypath=require('path');
const myport=process.env.PORT || 9800;

const myapp = myhttp.createServer((req,res)=>{
  if(req.url.match("\.css$")){
    const csspath=mypath.join(__dirname,"public",req.url);
    console.log(csspath);
    const readpath=myfs.createReadStream(csspath,"utf-8");
    res.writeHead(250,{"content-type":"text/css"})
    readpath.pipe(res);
   }
   else if(req.url.match("\.js$")){
    const jspath=mypath.join(__dirname,"public",req.url);
    console.log(jspath);
    const readpath=myfs.createReadStream(jspath,"utf-8");
    res.writeHead(250,{"content-type":"text/js"})
    readpath.pipe(res);
   }
   
   else if(req.url==="/"){
    myfs.readFile('public/home.html',(areq,bres)=>{
        res.write(bres);
        res.end();
    
    })
   }
   else if(req.url==="/about"){
    myfs.readFile('public/about.html',(areq,bres)=>{
        res.write(bres)
        res.end();
    })
   }
   else{
    myfs.readFile('public/error.html',(areq,bres)=>{
        res.write(bres);
        res.end();
    })
   }
})
myapp.listen(myport,()=>{
    console.log(`http://localhost:${myport}`);
}) 