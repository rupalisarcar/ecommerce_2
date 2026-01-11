import './Breadcrums.css';
import arrow_icon from '../../assets/breadcrum_arrow.png';


const Breadcrums = ({product})=>{
    return(
        <div className='breadcrums'>
            Home<img src={arrow_icon} alt='arrow_icon'/> Shop <img src={arrow_icon} alt='arrow_icon'/> {product.category} <img src={arrow_icon} alt='arrow_icon'/> {product.name} <img src={arrow_icon} alt='arrow_icon'/>
        </div>
    )
}

export default Breadcrums