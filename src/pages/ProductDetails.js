import { useParams } from "react-router-dom";

function ProductDetails(){
   const {id,title}=useParams()
    return(<div>
        <h1> Product Detals id={id} title={title}</h1>
    </div>)

}
export default ProductDetails;