import { useContext } from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from '../context/ShopContext';
import dropDown_icon from '../assets/dropdown_icon.png';
import Item from '../components/Nav/Item/Item';
const ShopCategory = (props) =>{
    const { all_product } = useContext(ShopContext)
    return(
        <div className='shop-category'>
            <img className="shopCategory_banner" src={props.banner} alt="banner"/>
            <div className='shopCategory_indexSort'>
                <p>
                    <span>Showing 1-12</span> out of 36 products
                </p>
                <div className='shopCategory_sort'>
                    Sort By <img src ={dropDown_icon} alt="sort"></img>
                </div>
            </div>
            <div className='shopCategory_products'>
                {all_product && all_product.map((item,i)=>{
                    if(props.category === item.category){
                       return <Item item={item} key={i}/>
                    }else return null;
                    })}
            </div>
            <div className='shopCategory_more'>
                Explore More
            </div>
        </div>
    )
}

export default ShopCategory