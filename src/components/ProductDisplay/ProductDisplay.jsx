import star_icon from '../../assets/star_icon.png';
import star_dull_icon from '../../assets/star_dull_icon.png';
import './ProductDisplay.css'
import { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
const ProductDisplay = ({product}) =>{
    const { addCart } = useContext(ShopContext)
    return(
        <div className="productDisplay">
            <div className='productDisplay-left'>
                <div className='productDisplay_image_list'>
                    <img src={product.image} alt=""/>
                    <img src={product.image} alt=""/>
                    <img src={product.image} alt=""/>
                    <img src={product.image} alt=""/>
                </div>
                 <div className='productDisplay_image'>
                    <img src={product.image} alt="" className='productDisplay_main_img'/>
                </div>
            </div>
            <div className='productDisplay-right'>
                <h2>{product.name}</h2>
                <div className='productDisplay_star'>
                    <img src={star_icon} alt=""/>
                    <img src={star_icon} alt=""/>
                    <img src={star_icon} alt=""/>
                    <img src={star_icon} alt=""/>
                    <img src={star_dull_icon} alt=""/>
                    <p>122</p>
                </div>
                <div className='productDisplay-right_prices'>
                    <div className='productDisplay-right_old_price'>Rs. {product.old_price}</div>
                    <div className='productDisplay-right_new_price'>Rs. {product.new_price}</div>
                </div>
                <div className='productDisplay-right_desc'>
                    <p>A lightweight, usually knitted, pullover t-shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.</p>
                </div>
                <div className='productDisplay-right_size'>
                    <h2>Select Size</h2>
                    <div className='productDisplay-right_sizes'>
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXL</div>
                    </div>
                </div>
                <button onClick={()=>addCart(product.id)}>Add To Cart</button>
                <p className='productDisplay_right_category'><span>Category:</span> Women T-Shirt,Crop Top</p>
                <p className='productDisplay_right_category'><span>Tags:</span> Modern,Latest</p>
            </div>
        </div>
    )
}

export default ProductDisplay;