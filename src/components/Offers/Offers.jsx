import './Offers.css';
import exclusive_image from '../../assets/exclusive_image.png';

const Offers = () =>{
    return(
        <div className='offers'>
            <div className='offers-left'>
                <h2>Exclusive</h2>
                <h2>Offers For You</h2>
                <p>ONLY ON BEST SELLER PRODUCTS</p>
                <button>Check Now</button>
            </div>
            <div className='offers'>
                <img src={exclusive_image} alt="exclusive_image"/>
            </div>
        </div>
    )
}
export default Offers