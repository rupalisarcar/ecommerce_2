import { Link } from 'react-router-dom';
import './Item.css';
const Item =(props)=>{
    return(
        <div className='item'>
            <Link to={`/product/${props.item.id}`}><img src={props.item?.image} onClick={window.scroll(0,0)}/></Link>
            <p>{props.item?.name}</p>
            <div className='item-prices'>
                <div className='item-price-new'>
                    RS. {props.item?.new_price}
                </div>
                <div className='item-price-old'>
                    Rs. {props.item?.old_price}
                </div>
            </div>
        </div>
    )
}

export default Item;