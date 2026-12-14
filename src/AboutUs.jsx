
import React from "react";
import "./AboutUs.css";

function AboutUs() {
    return (
        <div className="about-page">

            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-tag">WELCOME TO FRESHMART</span>
                    <h1>Fresh Food, <br />
                        Happy <span>Living.</span>
                    </h1>
                    <p>
                        Bringing fresh vegetables, quality meat and
                        delicious food straight to your doorstep.
                        Freshness and quality are our promise.
                    </p>
                    <button className="about-btn">
                        Explore Our Products
                    </button>
                </div>

                <div className="about-hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
                        alt="Fresh vegetables"
                    />
                </div>
            </section>

            {/* About Story */}
            <section className="about-story">
                <div className="about-story-image">
                    <img
                        src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
                        alt="Healthy fresh food"
                    />
                </div>

                <div className="about-story-content">
                    <span className="about-tag">OUR STORY</span>
                    <h2>Making Freshness Accessible to Everyone</h2>
                    <p>
                        At FreshMart, we believe that good food is the
                        foundation of a healthy and happy life.
                        We started with a simple idea: making everyday
                        grocery shopping easier, faster and better.
                    </p>
                    <p>
                        From farm-fresh vegetables to quality
                        non-vegetarian products, we bring carefully
                        selected products to your home with convenience
                        and care.
                    </p>
                </div>
            </section>

            {/* Mission and Vision */}
            <section className="about-values">
                <div className="about-value-card">
                    <div className="about-icon">🎯</div>
                    <h3>Our Mission</h3>
                    <p>
                        To make fresh, quality food easily accessible
                        through a simple, reliable and convenient
                        shopping experience.
                    </p>
                </div>

                <div className="about-value-card">
                    <div className="about-icon">🌱</div>
                    <h3>Our Vision</h3>
                    <p>
                        To become a trusted destination for everyday
                        groceries by delivering freshness, quality
                        and customer satisfaction.
                    </p>
                </div>

                <div className="about-value-card">
                    <div className="about-icon">❤️</div>
                    <h3>Our Promise</h3>
                    <p>
                        Quality products, transparent pricing and
                        customer-first service in every order.
                    </p>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="about-why">
                <div className="about-section-heading">
                    <span className="about-tag">WHY CHOOSE US</span>
                    <h2>Shopping Made Better</h2>
                    <p>Everything you need, with quality you can trust.</p>
                </div>

                <div className="about-features">
                    <div className="about-feature">
                        <span>🥬</span>
                        <h3>Fresh Products</h3>
                        <p>Carefully selected fresh food for everyday needs.</p>
                    </div>

                    <div className="about-feature">
                        <span>🚚</span>
                        <h3>Quick Delivery</h3>
                        <p>Convenient delivery right to your doorstep.</p>
                    </div>

                    <div className="about-feature">
                        <span>💰</span>
                        <h3>Affordable Prices</h3>
                        <p>Quality groceries at pocket-friendly prices.</p>
                    </div>

                    <div className="about-feature">
                        <span>🤝</span>
                        <h3>Customer First</h3>
                        <p>Your satisfaction and trust matter to us.</p>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="about-stats">
                <div>
                    <h2>100%</h2>
                    <p>Quality Focus</p>
                </div>

                <div>
                    <h2>Fresh</h2>
                    <p>Everyday Products</p>
                </div>

                <div>
                    <h2>24/7</h2>
                    <p>Online Shopping</p>
                </div>

                <div>
                    <h2>1 Goal</h2>
                    <p>Customer Happiness</p>
                </div>
            </section>

        </div>
    );
}

export default AboutUs;
