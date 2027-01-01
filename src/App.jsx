import { useState } from 'react'


function App() {
  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  function signup(e) {
    e.preventDefault()
    // console.log("form submitted");
    console.log({ form });
  }

  function handleInput(e) {
    // let value = e.target.value;
    // let name = e.target.name;
    // console.log(name , value)
    const {value , name} = e.target;
    setForm((prev) => ({...prev , [name] : value}))

  }

  return (
    <div>
      <h1>Form in React</h1>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name :</label>
        <input
         type="text"
          name="name"
           id="name"
           onInput={handleInput}
        //  onInput={(e) => setName(e.target.value)} 
        />
        <br />
        <label htmlFor="name">Email :</label>
        <input 
        type="text"
         name="email"
          id="email" 
          onInput={handleInput}
        // onInput={(e) => setEmail(e.target.value)}
         />
        <br />
        <label htmlFor="password">Password :</label>
        <input 
        type="text"
         name="password" 
         id="password"
         onInput={handleInput}
        //  onInput={(e) => setPassword(e.target.value)}
         />
        <br />
        <button>Submit</button>
      </form>
    </div>
  )
}
export default App
