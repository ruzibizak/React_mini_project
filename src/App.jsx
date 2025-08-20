import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Shop from "./assets/Shopping_Cart/Shop";
import Password from "./assets/User_Password/Password";
import Cars from "./assets/Nested_routes/Cars";
import CarDetail from "./assets/Nested_routes/CarDetail";
import Quotes_form from "./assets/Shopping_Cart/quotes"; 

function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="space-x-4">
          <Link to="/shop" className="text-blue-500 hover:underline">Shopping Cart</Link>
          <Link to="/password" className="text-blue-500 hover:underline">User Password</Link>
          <Link to="/cars" className="text-blue-500 hover:underline">Ugrid_cards</Link>
          <Link to="/Quotes_form" className="text-blue-500 hover:underline">Quotes_form</Link>
        </nav>

        <Routes>
          <Route path="/shop" element={<Shop />} />
          <Route path="/password" element={<Password />} />
          <Route path="/cars" element={<Cars />} /> 
          <Route path="/cars/:id" element={<CarDetail />} /> 
           <Route path="Quotes_form" element={<Quotes_form />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
