const express = require('express');
const webserverapp = express()
const port = 3000

webserverapp.get('/', (req, res) => {
 // res.send('Hello World!')
 //analizza la richiesta e 
 console.log("arriva richiesta, la stampo");
 console.log(req.rawHeaders);
 //restituisci la risposta
 //res.send("sei su un OS :"+ req.rawHeaders);
 if (req.rawHeaders[31] ==  '"Windows"') {
  res.send("sei su un OS Windows");
 } else {
  res.send("sei su un OS non Windows");
 }
})

webserverapp.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
console.log("server started");