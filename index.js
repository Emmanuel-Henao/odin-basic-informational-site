const http = require('http');
const fs = require('fs');
const path = require('path');

const server= 
http.createServer((req, res) => {
    let archivo='';

    if(req.url.startsWith('/public/')){
        const rutaArchivo= 
        path.join(__dirname,req.url);
        fs.readFile(rutaArchivo, (err,contenido) => {
            if(err){
                res.writeHead(404, {'content-type' : 'text/plain'})
                res.end('archivo no encontrado')
            } else {
                res.writeHead(200, {'content-type': 'text/css'})
                res.end(contenido)
            }
        })
        return;
    }

    if( req.url === '/' || req.url === '/index'){
        archivo = 'index.html'; 
    } else if (req.url === '/saludo'){
        archivo = 'saludo.html';
    } else if(req.url === '/about'){
        archivo = 'about.html';
    } else if(req.url === '/contact-me'){
        archivo = 'contact-me.html';
    } else {
        archivo = '404.html';
    }

    fs.readFile(path.join(__dirname, archivo), (err,contenido) => {
        if(err){
            res.writeHead(500,{'content-type': 'text/plain'});
            res.end('Error interno del servidor')
        } else {
            res.writeHead(200, {'content-type' : 'text/html'})
            res.end(contenido);
        }
    });
    })
    server.listen(9000, () => {
        console.log('servidor en http://localhost:9000');
    
});

