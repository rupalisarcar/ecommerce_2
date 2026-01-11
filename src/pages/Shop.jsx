import Hero from "../components/Hero/Hero";
import Offers from "../components/Offers/Offers";
import Popular from "../components/Popular/Popular";
import NewCollection from '../components/NewCollection/NewCollection';
import NewsLetter from "../components/Newsletter/NewsLetter";

const Shop = () =>{
    return(
        <>
            <Hero/>
            <Popular/>
            <Offers />
            <NewCollection />
            <NewsLetter/>
        </>
    )
}

export default Shop;