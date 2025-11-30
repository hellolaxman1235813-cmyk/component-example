function ProductCart(props){
    return(<div className="card w-25">
                <div className="card-header"><h1>{props.title}</h1></div>
                <div className="card-body">
                <img src={props.imagePath} className="card-img-top"/>
                <p>Price::{props.Price}</p>
                 <p>Description::{props.description}</p>
                 <button type="button" class="btn btn-primary"> Add to Cart</button>
                 <button type="button" class="btn btn-success"> Add to Cart</button>

                </div>
                <div className="card-footer">

                </div>


    </div>);

}
export default ProductCart;