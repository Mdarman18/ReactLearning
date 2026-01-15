function Product(props){
    return(
        <div style={{ border: "1px solid gray", width: "200px", margin: "10px", padding: "10px" }}>
<img src={props.image}alt={props.Product} width="150"></img>
<h2>{props.Product}</h2>
<p>Price:₹{props.price}</p>
        </div>
    )
}
export default Product;
