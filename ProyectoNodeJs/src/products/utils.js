const xl = require('excel4node');

const excelGenerator = (products, name, res) => {
    const formattedProducts = products.map((product) => {
        const id = product._id.toString();
        const { _id, ...restOfProduct } = product; 
        
        return {
            id,
            ...restOfProduct,
        };
    });

    let wb = new xl.Workbook();
    let ws = wb.addWorksheet('Inventario');

    for (let i = 1; i <= formattedProducts.length; i++) {
        const productData = Object.values(formattedProducts[i - 1]);
        
        for (let j = 1; j <= productData.length; j++) {
            let data = productData[j - 1];
            
            if (typeof data === 'string') {
                ws.cell(i, j).string(data);
            } else if (typeof data === 'number') {
                ws.cell(i, j).number(data);
            } else {
                ws.cell(i, j).string(String(data)); 
            }
        }
    }
    wb.write(`${name}.xlsx`, res);
};

module.exports = { excelGenerator };