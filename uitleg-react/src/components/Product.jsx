import App from "../App.jsx";
import Movie from "./movie.jsx";
import ProductList from "./ProductList.jsx";

const Product  = ({title, price, description}) => {
    return ( <section>
<h1>{title}</h1>
<h2>{description}</h2>
<h3>{price}</h3>
<h4>{button}</h4>

    </section> );
}
 
export default Product ;