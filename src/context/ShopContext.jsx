import { createContext, useState } from "react";
import all_product from '../assets/all_product';

export const ShopContext = createContext(null);

    const getCartItems = ()=>{
        let cart = {}
        for(let i=0;i<all_product.length;i++){
            cart[i]=0;
        }
        return cart;
    }

const ShopContextProvider = (props)=>{
    const [cartItems, setCartItems] = useState(getCartItems())

    const addCart=(itemId)=>{
        return setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }

    const removeCart = (itemId)=>{
        return setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    }

    const getTotal = () =>{
        let totalAmount=0;
        for(let cart in cartItems){
            console.log('cart',cartItems[cart])
            if(cartItems[cart]>0){
                console.log('itparseInt(cart)=', parseInt(cart))
                let itemInfo = all_product.find((pro)=>pro.id===parseInt(cart))
                console.log('itemInfo', itemInfo)
                totalAmount+=itemInfo.new_price*cartItems[cart]
            }
        }
        return totalAmount;
    }
    const getTotalCartItems = () =>{
        let totalItem=0;
        for(let cart in cartItems){
            if(cartItems[cart]>0){
                totalItem+=cartItems[cart]
            }
        }
        return totalItem
    }
     const contextValue = {all_product, cartItems,addCart, removeCart, getTotal,getTotalCartItems}

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider