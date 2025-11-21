import ShoppingCart from "./ShoppingCart";
import RegistrationForm from "./RegistrationForm";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1> Assignments </h1>
      <h2> Assignments1 : Shopping cart</h2>
      <ShoppingCart />
      <hr />
      <h2> Assignment2 : Registration Form</h2>
      <RegistrationForm />
    </div>
  );
}

export default App;