
import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const nonVegItems = [
    {
        id: 1,
        name: "Fresh Chicken",
        quantity: "500 g",
        price: 145,
        oldPrice: 180,
        rating: 4.6,
        discount: "19% OFF",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
        id: 2,
        name: "Chicken Drumsticks",
        quantity: "500 g",
        price: 175,
        oldPrice: 220,
        rating: 4.8,
        discount: "20% OFF",
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500"
    },
    {
        id: 3,
        name: "Fresh Fish",
        quantity: "500 g",
        price: 190,
        oldPrice: 240,
        rating: 4.5,
        discount: "21% OFF",
        image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500"
    },
    {
        id: 4,
        name: "Fresh Prawns",
        quantity: "250 g",
        price: 210,
        oldPrice: 260,
        rating: 4.7,
        discount: "19% OFF",
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
        id: 5,
        name: "Chicken Curry Cut",
        quantity: "500 g",
        price: 155,
        oldPrice: 195,
        rating: 4.6,
        discount: "20% OFF",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=500"
    }
];

function NonVeg() {
    let dispatch = useDispatch();
    return (
        <>
            <ToastContainer position="bottom-center" autoClose={2000} />
            <div className="nonveg-page">

            <div className="nonveg-header">
                <div>
                    <span className="nonveg-tag">FRESH & QUALITY</span>
                    <h1>Non-Veg Specials 🍗</h1>
                    <p>Freshly sourced meat and seafood delivered to your doorstep.</p>
                </div>

                <span className="nonveg-count">5 Products</span>
            </div>

            <div className="nonveg-grid">
                {nonVegItems.map((item) => (
                    <div className="nonveg-card" key={item.id}>

                        <div className="nonveg-image-box">
                            <span className="nonveg-discount">
                                {item.discount}
                            </span>

                            <img src={item.image} alt={item.name} />

                            <button className="nonveg-wishlist">
                                ♡
                            </button>
                        </div>

                        <div className="nonveg-details">
                            <h3>{item.name}</h3>

                            <p className="nonveg-quantity">
                                {item.quantity}
                            </p>

                            <div className="nonveg-rating">
                                ⭐ {item.rating}
                                <span> | Quality product</span>
                            </div>

                            <div className="nonveg-bottom">
                                <div className="nonveg-price">
                                    <strong>₹{item.price}</strong>
                                    <del>₹{item.oldPrice}</del>
                                </div>

                                 <button onClick={() => {dispatch(addToCart(item));
							toast.success(`nonVegItems ${item.name} added to cart successfully!`);}}>  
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

export default NonVeg;
