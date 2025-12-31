const http = require('http');
const fs = require('fs');

//Leemos los datos json, de esta forma podemos mostralos en la pagina pero no todavia usarlo en codigo javascript
const data = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/dev-data/data.json`, 'utf-8');

//Todos son Sync, esto es porque estos codigos se corren una vez (cuando se inicializa la pagina), en cambio los que tienen callbacks se llaman vbarias veces.
const templatesOver = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/overview.html`, 'utf-8');
const templatesCard = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/card.html`, 'utf-8');
const templatesProduct = fs.readFileSync(`${__dirname}/../complete-node-bootcamp/1-node-farm/starter/templates/product.html`, 'utf-8');

const dataObj = JSON.parse(data); // Esto crea el objeto, aunque para enviarlo al navegador usamos el string 'data'

const server = http.createServer((req, res) => {
    const pathName = req.url;
//
    if (pathName === '/' || pathName === '/overview') {
        res.writeHead(200,{'Content-Type': 'text/html'}); //Con este le estamos diciendo que la informacion que recibira debe leerlo en html, sino no podra leerlo
        res.end(templatesOver)
    } else if (pathName === '/api') {
        // Aquí enviamos el contenido del archivo que leímos arriba
        res.writeHead(200, { 'Content-type': 'application/json' });
        res.end(data);
    }else if(pathName === '/product'){
        res.end('Productos aqui');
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