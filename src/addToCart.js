import { getCartProductFromLS } from "./getCartProductFromLS"

export const addToCart = (event, id, stock) => {


    let arrLocalStorageProduct = getCartProductFromLS()


    const currentProdElem = document.querySelector(`#card${id}`)

    let quantity = currentProdElem.querySelector('.productQuantity').innerText
    let price = currentProdElem.querySelector('.productPrice').innerText

    console.log(quantity, price);

    quantity = Number(quantity)
    price = price.replace("₹", "");
    price = price * quantity;


    let updatedCart = {id, quantity, price}
    arrLocalStorageProduct.push(updatedCart)
    localStorage.setItem('cartProductLS', JSON.stringify(arrLocalStorageProduct))



}