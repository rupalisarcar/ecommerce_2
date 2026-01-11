import './Popular.css';
import data_product from '../../assets/data'
import Item from '../Nav/Item/Item';
const Popular=()=>{
    return(
        <div className='popular'>
            <h1>Popular in Women</h1>
            <hr/>
            <div className='popular_item'>
                {data_product && data_product.map((item,i)=>{
                    return <Item item={item} key={i}/>
                })}
            </div>
        </div>
    )
}

export default Popular;