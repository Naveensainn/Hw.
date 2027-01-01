import { useEffect, useState } from "react";

function Timer(){
  return (
    <div>
      <h2>
        Timer componet
      </h2>
    </div>
  );
}

function App({ title = "App Component"}){
  const [productCount, setProductCount] = useState(0);
  const [products, setProduct ] = useState([]);
  const [name , setName] = useState("");




  useEffect(() =>{
  fetch("https://dummyjson.com/products")
   .then((res) => res.json())
   .then((data) => {
     console.log(data);
     setProductCount(data.total);
   });
  },[]);

   return (
    <div>
      products - {productCount} , {title}
      <input type="text" onInput={(e) => setName(e.target.value)} />
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
   );
}

export default App;