import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import { useParams } from "react-router-dom";
import Breadcrums from "../components/Breadcrums/Breadcrums";
import ProductDisplay from "../components/ProductDisplay/ProductDisplay";
import DescriptionBox from "../components/DescriptionBox";
import RelatedProduct from "../components/RelatedProduct";

const Product = () =>{
    const {all_product} = useContext(ShopContext);
    const {productId} = useParams();
    const product  = all_product?.find((el)=>el.id === parseInt(productId))
    return(
        <>
        <Breadcrums product={product}/>
        <ProductDisplay product={product}/>
        <DescriptionBox/>
        <RelatedProduct />
        </>
    )
}

export default Product