const http = require('http');
const fs = require('fs');
const url  = require('url');


const tempOverview=fs.readFileSync(`${__dirname}/templates/template-overview.html`,'utf-8');
const tempCard=fs.readFileSync(`${__dirname}/templates/template-card.html`,'utf-8');
const tempProduct=fs.readFileSync(`${__dirname}/templates/template-product.html`,'utf-8');

const data =fs.readFileSync(`${__dirname}/data.json`,'utf-8');

const dataObj = JSON.parse(data);




const replaceTemplate=(temp,product)=>{
    let output = temp.replace(/{%PRODUCTNAME%}/g,product.productName);
    output = output.replace(/{%IMAGE%}/g, product.image);
    output = output.replace(/{%PRICE%}/g, product.price);
    output = output.replace(/{%CPU%}/g, product.cpu);
    output = output.replace(/{%STORAGE%}/g, product.storage);
    output = output.replace(/{%DESCRIPTION%}/g, product.description);
    output = output.replace(/{%ID%}/g, product.id);
    return output;
}


const server = http.createServer((req,res)=>{
const {query,pathname} = url.parse(req.url ,true);

if (pathname==='/'|| pathname==='/overview'){
    res.writeHead(200,{'content-type':'text/html'});
    const cardsHtml = dataObj.map(el=> replaceTemplate(tempCard,el)).join('');
    const output = tempOverview.replace('{%PRODUCT_CARDS%}',cardsHtml)
    res.end(output);
}else if (pathname==='/product'){
    res.writeHead(200,{'content-type':'text/html'});
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);
}
else if (pathname==='/api'){
   res.writeHead(200,{'content-type':'application/json'});
   res.end(data);
}
else {
    res.writeHead(404, { 'Content-type': 'text/html' });
    res.end('<h1>Page not found!</h1>');
  }

})





























server.listen(8000,'127.0.0.1', ()=>{
    console.log('listening on port 8000');
    
})