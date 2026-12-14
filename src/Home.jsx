
import React from "react";
import "./Home.css";

const products = [
    {
        id: 1,
        name: "Fresh Tomatoes",
        quantity: "500 g",
        price: 35,
        oldPrice: 45,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        id: 2,
        name: "Fresh Chicken",
        quantity: "500 g",
        price: 145,
        oldPrice: 180,
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
    },
    {
        id: 3,
        name: "Fresh Broccoli",
        quantity: "1 pc",
        price: 55,
        oldPrice: 70,
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500"
    },
    {
        id: 4,
        name: "Fresh Prawns",
        quantity: "250 g",
        price: 210,
        oldPrice: 260,
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    }
];

function Home() {
    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="home-hero">
                <div className="home-hero-content">
                    <span className="home-tag">
                        FRESHNESS AT YOUR DOORSTEP
                    </span>

                    <h1>
                        Groceries Made
                        <br />
                        <span>Fresh & Easy.</span>
                    </h1>

                    <p>
                        Shop fresh vegetables, quality meat and everyday
                        essentials at amazing prices. Get everything
                        delivered right to your doorstep!
                    </p>

                    <a href="#categories" className="home-shop-btn">
                        Shop Now →
                    </a>

                    <div className="home-delivery-info">
                        <span>🥬 Fresh Products</span>
                        <span>🚚 Home Delivery</span>
                    </div>
                </div>

                <div className="home-hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
                        alt="Fresh groceries"
                    />
                </div>
            </section>

            {/* Search Bar */}
            <section className="home-search">
                <span>🔍</span>
                <input
                    type="text"
                    placeholder="Search for vegetables, chicken, fruits..."
                />
                <button>Search</button>
            </section>

            {/* Categories */}
            <section className="home-categories" id="categories">
                <div className="home-section-heading">
                    <div>
                        <span className="home-tag">EXPLORE OUR STORE</span>
                        <h2>Shop By Category</h2>
                    </div>
                    <p>Everything you need in one place.</p>
                </div>

                <div className="home-category-grid">

                    <a href="/veg" className="home-category-card">
                        <img
                            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500"
                            alt="Vegetables"
                        />
                        <div>
                            <h3>Vegetables 🥦</h3>
                            <p>Fresh & Healthy</p>
                        </div>
                    </a>

                    <a href="/nonveg" className="home-category-card">
                        <img
                            src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500"
                            alt="Non Vegetarian"
                        />
                        <div>
                            <h3>Non-Veg 🍗</h3>
                            <p>Fresh Meat & Seafood</p>
                        </div>
                    </a>

                    <a href="#products" className="home-category-card">
                        <img
                            src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500"
                            alt="Fruits"
                        />
                        <div>
                            <h3>Fresh Fruits 🍎</h3>
                            <p>Nature's Goodness</p>
                        </div>
                    </a>

                    <a href="#products" className="home-category-card">
                        <img
                            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
                            alt="Food essentials"
                        />
                        <div>
                            <h3>Daily Essentials 🛒</h3>
                            <p>Everyday Needs</p>
                        </div>
                    </a>

                </div>
            </section>

            {/* Offer Banner */}
            <section className="home-offer">
                <div>
                    <span>LIMITED TIME OFFER</span>
                    <h2>Fresh Deals, Better Meals!</h2>
                    <p>Discover great value on your everyday groceries.</p>
                    <a href="#products">Explore Deals →</a>
                </div>

                <div className="home-offer-icon">
                    🛍️
                </div>
            </section>

            {/* Popular Products */}
            <section className="home-products" id="products">
                <div className="home-section-heading">
                    <div>
                        <span className="home-tag">CUSTOMER FAVOURITES</span>
                        <h2>Popular Products</h2>
                    </div>
                    <a href="/veg" className="home-view-all">
                        View All →
                    </a>
                </div>

                <div className="home-product-grid">
                    {products.map((item) => (
                        <div className="home-product-card" key={item.id}>

                            <div className="home-product-image">
                                <span>BEST SELLER</span>
                                <img src={item.image} alt={item.name} />
                            </div>

                            <div className="home-product-details">
                                <h3>{item.name}</h3>
                                <p>{item.quantity}</p>

                                <div className="home-product-bottom">
                                    <div>
                                        <strong>₹{item.price}</strong>
                                        <del>₹{item.oldPrice}</del>
                                    </div>

                                    <button>ADD +</button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="home-benefits">
                <div className="home-section-heading">
                    <div>
                        <span className="home-tag">THE FRESHMART PROMISE</span>
                        <h2>Why Shop With Us?</h2>
                    </div>
                </div>

                <div className="home-benefit-grid">

                    <div className="home-benefit-card">
                        <span>🥬</span>
                        <h3>Fresh Quality</h3>
                        <p>Carefully selected products for your family.</p>
                    </div>

                    <div className="home-benefit-card">
                        <span>🚚</span>
                        <h3>Fast Delivery</h3>
                        <p>Get your groceries delivered to your doorstep.</p>
                    </div>

                    <div className="home-benefit-card">
                        <span>💰</span>
                        <h3>Best Prices</h3>
                        <p>Shop your favourites at affordable prices.</p>
                    </div>

                    <div className="home-benefit-card">
                        <span>❤️</span>
                        <h3>Customer Care</h3>
                        <p>Your happiness and satisfaction come first.</p>
                    </div>

                </div>
            </section>

            {/* Bottom Banner */}
            <section className="home-bottom-banner">
                <h2>Good Food. Great Life. 🌱</h2>
                <p>
                    Make every meal special with fresh and quality groceries.
                </p>
                <a href="#categories">Start Shopping →</a>
            </section>

        </div>
    );
}

export default Home;
