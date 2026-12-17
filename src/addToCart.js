import { getCartProductFromLS } from "./getCartProductFromLS"
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue"

getCartProductFromLS();

export const addToCart = (event, id, stock) => {


    let arrLocalStorageProduct = getCartProductFromLS()


    const currentProdElem = document.querySelector(`#card${id}`)

    let quantity = currentProdElem.querySelector('.productQuantity').innerText
    let price = currentProdElem.querySelector('.productPrice').innerText

    console.log(quantity, price);

    quantity = Number(quantity)
    price = price.replace("₹", "");

    let existingProd = arrLocalStorageProduct.find((currProd) => currProd.id === id);
    if (existingProd && quantity > 1) {
        quantity = Number(existingProd.quantity) + Number(quantity);
        price = Number(price * quantity);

        let updatedCart = {id, quantity, price}
        updatedCart = arrLocalStorageProduct.map((currProd) => {
            return (currProd.id === id) ? updatedCart : currProd; 
        })
        console.log(updatedCart);
        

        localStorage.setItem('cartProductLS', JSON.stringify(updatedCart))

        // show toast 
          showToast("add", id)

    }
    
    if (existingProd) {
        return false;
    }



    price = Number(price * quantity);


    let updatedCart = {id, quantity, price}
    arrLocalStorageProduct.push(updatedCart)
    localStorage.setItem('cartProductLS', JSON.stringify(arrLocalStorageProduct))


    // update cart value
    updateCartValue(arrLocalStorageProduct)



      showToast("delete", id)

}