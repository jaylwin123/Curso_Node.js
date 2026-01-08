const http = require('http');
const url = require('url');
const fs = require('fs');
require('slugify');


const reemplazar_temp = require('../modules/reemplazar_temp')

const data = fs.readFileSync(`${__dirname}/../dev-data/data.json`, 'utf-8');

const tempOverview = fs.readFileSync(`${__dirname}/../templates/overview.html`, 'utf-8');
const tempCard = fs.readFileSync(`${__dirname}/../templates/Card.html`, 'utf-8');
const templatesProduct = fs.readFileSync(`${__dirname}/../templates/product.html`, 'utf-8');

const dataObj = JSON.parse(data);

const servidor = http.createServer((req,res) =>{
    const {query , pathname } = url.parse(req.url,true);

    if(pathname === '/' || pathname === '/overview'){
        res.writeHead(200,{'Content-Type': 'text/html'});
        const cardHTML = dataObj.map(el => reemplazar_temp(tempCard,el)).join('');
        const output = tempOverview.replace(/{%PRODUCT_CARDS%}/g, cardHTML);
        res.end(output);
    }else if(pathname === '/base'){
        res.writeHead(200,{'Content-type': 'application/json'});
        res.end(data); //res.end solo acepta string y data.Obj pasa a ser un objeto de javasscript
    }else if(pathname === '/product'){
            res.writeHead(200,{'Content-Type': 'text/html'});
            const product = dataObj[query.id];
            const output = reemplazar_temp(templatesProduct, product);
            res.end(output);
    }else{
        res.writeHead(404, {
            'Content-Type': 'text/html',
            'my-own-header': 'hello'
        });
    res.end('<h1>Pagina no encontrada</h1>');
    }
    
});

servidor.listen(8000, '127.0.0.1' , () =>{
    console.log('Servidor en Linea');
})  