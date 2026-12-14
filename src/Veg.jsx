
import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from "react-toastify";

const vegItems = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        quantity: "500 g",
        price: 35,
        oldPrice: 45,
        rating: 4.5,
        discount: "22% OFF",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        id: 2,
        name: "Fresh Broccoli",
        quantity: "1 pc",
        price: 55,
        oldPrice: 70,
        rating: 4.6,
        discount: "21% OFF",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
        id: 3,
        name: "Fresh Carrots",
        quantity: "500 g",
        price: 30,
        oldPrice: 40,
        rating: 4.4,
        discount: "25% OFF",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
        id: 4,
        name: "Green Capsicum",
        quantity: "500 g",
        price: 40,
        oldPrice: 50,
        rating: 4.3,
        discount: "20% OFF",
        image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500"
    },
    {
        id: 5,
        name: "Fresh Spinach",
        quantity: "250 g",
        price: 25,
        oldPrice: 35,
        rating: 4.5,
        discount: "28% OFF",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500"
    }
];

function Veg() {
    let dispatch = useDispatch();
    return (
        <> 
            <ToastContainer position="bottom-center" autoClose={2000} />
        <div className="veg-page">
            <div className="veg-header">
                <div>
                    <span className="veg-tag">FRESH & HEALTHY</span>
                    <h1>Fresh Vegetables 🥦</h1>
                    <p>Farm fresh vegetables delivered to your doorstep.</p>
                </div>
                <span className="veg-count">5 Products</span>
            </div>

            <div className="veg-grid">
                {vegItems.map((item) => (
                    <div className="veg-card" key={item.id}>
                        <div className="veg-image-box">
                            <span className="veg-discount">
                                {item.discount}
                            </span>
                            <img src={item.image} alt={item.name} />
                            <button className="veg-wishlist">♡</button>
                        </div>

                        <div className="veg-details">
                            <h3>{item.name}</h3>
                            <p className="veg-quantity">{item.quantity}</p>

                            <div className="veg-rating">
                                ⭐ {item.rating}
                                <span> | Fresh quality</span>
                            </div>

                            <div className="veg-bottom">
                                <div className="veg-price">
                                    <strong>₹{item.price}</strong>
                                    <del>₹{item.oldPrice}</del>
                                </div>

                                <button onClick={() => {dispatch(addToCart(item)); 
toast.success(`vegItems ${item.name} added to cart successfully!`);}}>  
		Add to Cart
	</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        </>
    );
}

export default Veg;
