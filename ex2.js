import fs from 'fs';
import colors from 'colors';

colors.setTheme({
    specialProduct: ['green', 'underline'] 
});

const fileContent = fs.readFileSync('products.txt', 'utf8');
const products = fileContent.split('\n');

const availableColors = ['red', 'blue', 'yellow', 'magenta', 'cyan'];

products.forEach((product, index) => {

    const cleanedProduct = product;

    if (index === 0) { 
    console.log(cleanedProduct.specialProduct); 
}

    const colorChooser = availableColors[index % availableColors.length];
        console.log(colors[colorChooser](cleanedProduct));
    
});