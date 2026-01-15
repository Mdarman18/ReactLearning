function Loops() {
  const user = ["Aman", "Sara", "Ravi", "Priya", "John"];
  const Product = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 30000 },
    { name: "Tablet", price: 20000 },
  ];

  return (
    <div>
      {user.map((ele) => (
        <ul key={ele}>
          <li>{ele}</li>
        </ul>
      ))}
      {Product.map((idx) => (
        <div key={idx}>
          <div>{idx.name}</div>
          <div>{idx.price}</div>
        </div>
      ))}
    </div>
  );
}
export default Loops;
