import React from "react";
import ReactDOM from "react-dom/client";
import RestaurantCard from "./RestaurantCard";
import { restaurants } from "./data";

/**
 * Header
 * - Logo
 * - Nav list
 * Body 
 * - Search bar
 * - Restaurant Container
 *      - Restaurant Card
 *          - Image
 *          - Name
 *          - Rating
 * Footer
 * - Copyright
 * - Links
 * - Contact information
 */

const Header = () => {
    const logo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrONnVO6koUTI2U-v1fsJVM0P0EPMn7Vo1Zw&s";
    return (
        <div className="header flex justify-between items-center p-2 shadow-xl sticky top-0 bg-white z-10">
            <div className="logo-container ml-10">
                <img src={logo} alt="Logo" className="logo h-20 w-full" />
            </div>
            <div className="nav-items mr-20 text-xl font-semibold">
                <ul className="flex gap-10">
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

const Body = () => {
    return (
        <div className="body p-5">
            <div className="search-bar">Search</div>
            <div className="grid grid-cols-4 gap-5 mt-5">
                {restaurants.map((res) => (
                    <RestaurantCard key={res.id} resData={res} />
                ))}
            </div>
        </div>
    );
};

const Footer = () => {
    return (
        <div className="footer"></div>
    );
};

const AppLayout = () => {
    return (
        <div className="app">
            <Header />
            <Body />
            <Footer />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
