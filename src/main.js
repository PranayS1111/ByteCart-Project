import './style.css'

import product from './api/product.json'
import { showProductContainer } from './homeProductsCard';

console.log(product);


showProductContainer(product)
