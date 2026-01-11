import './Description.css'
const DescriptionBox = () =>{
    return(
        <div className='descriptionBox'>
            <div className='description_navigator'>
                <div className='description_nav_box'>Description</div>
                <div className='description_nav_box fade'>Reviews(122)</div>
            </div>
            <div className='description_desc'>
                <p>A product description is a piece of marketing copywriting that tells people what a product is and why it's worth buying. Beyond a list of product details or features, a good product description tells a story about what makes that product special, with the goal of persuading customers to make a purchase.</p>
                <p>The four main types of consumer products in marketing, based on buying habits, are Convenience, Shopping, Specialty, and Unsought goods, differing in cost, frequency of purchase, and effort consumers put into buying them, from everyday items like milk (convenience) to luxury watches (specialty) or life insurance (unsought)</p>
            </div>
        </div>
    )
}
export default DescriptionBox