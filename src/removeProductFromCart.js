import { getCartProductFromLS } from "./getCartProductFromLS"
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";

export const removeProductFromCart = (id) => {
    let cartProducts = getCartProductFromLS()

    cartProducts = cartProducts.filter((curProd) => curProd.id !== id);

    
    
    // update to localStorage
    localStorage.setItem('cartProductLS', JSON.stringify(cartProducts))


    // to remove the div on click 
    let removeDiv = document.getElementById(`card${id}`)
    if (removeDiv) {
        removeDiv.remove()
    }



    showToast("delete", id)


    

    updateCartValue(cartProducts)

}



