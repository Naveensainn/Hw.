// function Navbar() {
//   return (
//     <ul>
//       <li>Home</li>
//       <li>Shop</li>
//       <li>About</li>
//       <li>Login</li>
//     </ul>
//   );
// }

import Navbar from "./Navbar";

const products = [
  {
    title: "Nike ka Jutta",
    price: 10255,
  },
  {
    title: "Puma ka Shoes",
    price: 10277,
  },
  {
    title: "Goldstar ka Jutta",
    price: 2255,
  },
]

function App() {
  return (
    <div>
      <Navbar/>
      <div style={{backgroundColor: "white",color: "black"}}>
        {products.map((product , i) => {
          return (
            <article key={i}>
              <p>{product.title}</p>
              <p>{product.price}</p>
            </article>
          );
        })}
      </div>
      <h1>hiii</h1>
    </div>
  );
}

export default App;

