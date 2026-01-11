import './Footer.css';
import FooterLogo from '../../assets/logo_big.png';
import instagram_icon from '../../assets/instagram_icon.png';
import pinterest_icon from '../../assets/pintester_icon.png';
import whatsapp from '../../assets/whatsapp_icon.png';
const Footer = () =>{
    return(
        <div className='footer'>
            <div className='footer_logo'>
                <img src={FooterLogo} alt="footer_logo"/>
                <p>SHOPPER</p>
            </div>
            <ul className='footer_links'>
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <div className='footer_social_icon'>
                <div className='footer_icon_container'>
                    <img src={instagram_icon} alt="instagram_icon"/>
                </div>
                <div className='footer_icon_container'>
                    <img src={pinterest_icon} alt="pinterest_icon"/>
                </div>
                <div className='footer_icon_container'>
                    <img src={whatsapp} alt="whatsapp"/>
                </div>
            </div>
            <div className="footer_copyright">
                <hr/>
                <p>Copyright @ 2026 - All Right Reserved</p>
            </div>
        </div>
    )

}

export default Footer;