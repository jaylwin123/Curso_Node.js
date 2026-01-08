module.exports = (temp,producto) => {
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