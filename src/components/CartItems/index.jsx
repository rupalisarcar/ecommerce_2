import { useContext } from 'react';
import './CartItems.css';
import { ShopContext } from '../../context/ShopContext';
import remove_icon from '../../assets/cart_cross_icon.png';

const CartItems = () =>{
    const {all_product, cartItems,getTotal, removeCart} = useContext(ShopContext)
    console.log(cartItems)
    return(
        <div className="cartitems">
            <div className='cartitems_format_main'>
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr/>
            {all_product && all_product.map((item)=>{
                console.log('item', cartItems)
                if(cartItems[item.id]>0){
                    return <div>
                        <div className='cartitems_format cartitems_format_main'>
                            <img src={item.image} alt="" className='cartitems_product_icon'/>
                            <p>{item.name}</p>
                            <p>${item.new_price}</p>
                            <button className='cartitems_quantity'>{cartItems[item.id]}</button>
                            <p>{item.new_price * cartItems[item.id]}</p>
                            <img className="cartitems_remove_icon" src={remove_icon} alt="remove" onClick={()=>removeCart(item.id)}/>
                        </div>
                        <hr/>
                    </div>
                }
                return null;
            })}
            <div className='cartitems_down'>
                <div className='cartitems_total'>
                    <h2>Total Cart</h2>
                    <div>
                        <div className='cartitems_total_item'>
                            <p>Subtotal</p>
                            <p>Rs. {getTotal()}</p>
                        </div>
                        <hr/>
                        <div className='cartitems_total_item'>
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <hr/>
                        <div className='cartitems_total_item'>  
                            <h3>Total</h3>
                            <h3>Rs. {getTotal()}</h3>
                        </div>
                    </div>
                    <button>Proceed to Checkout</button>
                </div>
                <div className='cartitems_promocode'>
                    <p>If you have promo code, Enter it here</p>
                    <div className='cartItems_promobox'>
                        <input type='text' placeholder='Promocode'/>
                        <button>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItems;