import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import MenuItem from "../components/MenuItem";
import Header from "../components/Header";
import "./Menu.css"; // Ensure you created this file

function Menu() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Menu Data
  useEffect(() => {
    api.get(`/restaurants/${id}/menu`)
      .then((res) => {
        setMenu(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching menu:", err);
        setLoading(false);
      });
  }, [id]);

  // Calculate Total Price for the Cart
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  const placeOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    
    if (!user) {
      alert("Please login to place an order");
      return navigate("/login");
    }

    try {
      // NOTE: Ensure your backend route is exactly /restaurants/:id/order
      // If you get a 404, check your Backend index.js/app.js routes.
      await api.post(`/restaurants/${id}/order`, {
        userId: user._id,
        items: cart, // Sending the full array of items
        totalAmount: totalPrice
      });

      navigate("/order-placed");
    } catch (error) {
      console.error("Order Failed:", error);
      alert("Failed to place order. Check console for details.");
    }
  };

  if (loading) return <div className="loader">Loading delicious menu...</div>;

  return (
    <>
      <Header />
      <div className="menu-container">
        <div className="menu-header">
          <h2 className="page-title">Menu</h2>
          <p className="menu-count">{menu.length} ITEMS AVAILABLE</p>
        </div>

        <div className="menu-list">
          {menu.map((item) => (
            <MenuItem
              key={item._id}
              item={item}
              cart={cart}
              setCart={setCart}
            />
          ))}
        </div>

        {/* Floating Cart Bar - Swiggy Style */}
        {cart.length > 0 && (
          <div className="fixed-cart-bar" onClick={placeOrder}>
            <div className="cart-text">
              <span className="cart-qty">{cart.length} ITEMS</span>
              <span className="cart-divider">|</span>
              <span className="cart-price">₹{totalPrice}</span>
            </div>
            <div className="cart-action">
              VIEW CART 🛒
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Menu;