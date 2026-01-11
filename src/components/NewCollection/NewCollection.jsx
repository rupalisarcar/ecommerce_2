import './NewCollection.css';
import new_collection from '../../assets/new_collections';
import Item from '../Nav/Item/Item';
const NewCollection = () =>{
    return(
        <div className='newCollection'>
            <h2>New Collections</h2>
            <hr />
            <div className='collection'>
                {new_collection && new_collection.map((item,i)=>
                    <Item item={item} key={i}/>
                )}
            </div>
        </div>
    )
}

export default NewCollection;