import './nav.css'
import logo from '../../assets/logo.png';
import cart_icon from '../../assets/cart_icon.png'
import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
const NavBar = () =>{
    const {getTotalCartItems} = useContext(ShopContext)
    const [menu,setMenu]=useState('shop')
    return(
        <div className="navBar">
            <div className="nav-logo">
                <img src={logo} alt="navLogo"/>
                <p>Shopper</p>
            </div>
            <ul className='nav-menu'>
                <li onMouseOver={()=>setMenu('shop')}><Link className="link" to='/'>Shop</Link> {menu==='shop'?<hr/>:<></>}</li>
                <li onMouseOver={()=>setMenu('women')}><Link className="link" to='/womens'>Women</Link> {menu==='women'?<hr/>:<></>}</li>
                <li onMouseOver={()=>setMenu('men')}><Link className="link" to='/mens'>Men</Link> {menu==='men'?<hr/>:<></>}</li>
                <li onMouseOver={()=>setMenu('kids')}><Link className="link" to='/kids'>Kids</Link> {menu==='kids'?<hr/>:<></>}</li>
            </ul>
            <div className='nav-login-cart'>
                <Link to='/login'><button>Login</button></Link>
                {getTotalCartItems()>0 && <Link to='/cart'><img src={cart_icon} alt="cart_icon"/></Link>}
                {getTotalCartItems()==0 && <img src={cart_icon} alt="cart_icon"/>}
                <div className='nav-cart-count'>{getTotalCartItems()}</div>
            </div>
        </div>
    )
}

export default NavBar;