import React from "react";
import ReactDOM from "react-dom/client";
import RestaurantCard from "./RestaurantCard";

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
        <div className="header flex justify-between items-center p-2 shadow-xl">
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
            <div className="restaurant-list flex gap-5 mt-5">
                <RestaurantCard
                    img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx4lW4Cg7I2G0WokYTXvEkT9ADBpRyqHLrSRe66bxeZ2b4J16p6Ka0mbTd&s=10"
                    name="Meghna Foods"
                    price="500"
                    rating="4.5"
                    time="30 mins"
                    distance="1.5 km"
                    description="Delicious food from the heart of the city. Experience the taste of tradition with every bite."
                />
                <RestaurantCard
                    img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx4lW4Cg7I2G0WokYTXvEkT9ADBpRyqHLrSRe66bxeZ2b4J16p6Ka0mbTd&s=10"
                    name="Restaurant Name"
                    price="$20"
                    rating="4.5"
                    time="30 mins"
                    distance="1.5 km"
                    description="Lorem ipsum dolor sit amet lorem ipsum dolor sit amet"
                />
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
