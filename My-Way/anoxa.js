const http = require('http');
const fs = require('fs');
const url = require('url');

const replaceTemplate = (temp,producto) => {
    let output = temp.replace(/{%PRODUCTNAME%}/g , producto.productName);
    output = output.replace(/{%IMAGE%}/g , producto.image);
    output = output.replace(/{%PRICE%}/g , producto.price);
    output = output.replace(/{%FROM%}/g , producto.from);
    output = output.replace(/{%NUTRIENTSNAME%}/g , producto.nutrients);
    output = output.replace(/{%QUANTITY%}/g , producto.quantity);
    output = output.replace(/{%DESCRIPTION%}/g , producto.description);
    output = output.replace(/{%ID%}/g , producto.id);
    
    if(!producto.organic) output = output.replace(/{%NOT_ORGANIC%}/g, 'not-organic');
    
    return output;
}
//Leemos los datos json, de esta forma podemos mostralos en la pagina pero no todavia usarlo en codigo javascript
const data = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/dev-data/data.json`, 'utf-8');

//Todos son Sync, esto es porque estos codigos se corren una vez (cuando se inicializa la pagina), en cambio los que tienen callbacks se llaman vbarias veces.
const templatesOver = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/overview.html`, 'utf-8');
const templatesCard = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/card.html`, 'utf-8');
const templatesProduct = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/product.html`, 'utf-8');

const dataObj = JSON.parse(data); // Esto crea el objeto, aunque para enviarlo al navegador usamos el string 'data'

const server = http.createServer((req, res) => {

    const {query,pathname} = url.parse(req.url,true);
//
    if (pathname === '/' || pathname === '/overview') {
        res.writeHead(200,{'Content-Type': 'text/html'}); //Con este le estamos diciendo que la informacion que recibira debe leerlo en html, sino no podra leerlo
        const cardHTML = dataObj.map(el => replaceTemplate(templatesCard, el)).join('');
        const output = templatesOver.replace('{%PRODUCT_CARDS%}', cardHTML);
        res.end(output);
        
    } else if (pathname === '/api') {
        // Aquí enviamos el contenido del archivo que leímos arriba
        res.writeHead(200, { 'Content-type': 'application/json' });
        res.end(data);
    }else if(pathname === '/product'){
        res.writeHead(200,{'Content-Type': 'text/html'});
        const product = dataObj[query.id];
        const output = replaceTemplate(templatesProduct, product);
        res.end(output);
    }else {
        res.writeHead(404, {
            'Content-Type': 'text/html',
            'my-own-header': 'hello'
        });
        res.end('<h1>Pagina no encontrada</h1>');
}
});

server.listen(8000, '127.0.0.1', () => {
console.log('El servidorrrrrrr esta en linea');
});