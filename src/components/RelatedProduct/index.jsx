import './RelatedProduct.css';
import data_product from '../../assets/data';
import Item from '../Nav/Item/Item';
const RelatedProduct = () =>{
    return(
        <div className="relatedProduct">
            <h2>Related Products</h2>
            <hr />
            <div className='relatedProduct_items'>
                {data_product && data_product.map((item,i)=>(
                    <Item item={item} key={i}/>
                ))}
            </div>
        </div>
    )
}

export default RelatedProduct;