import React from "react";
import { Star, Clock, MapPin } from "lucide-react";

const RestaurantCard = ({ img, name, price, rating, time, distance, description }) => {
    return (
        <div className="restaurant-card w-80 border border-gray-200 rounded-xl shadow-md overflow-hidden">
            <img src={img} alt="restaurant-image" className="w-full h-48 object-cover shadow-xl" />
            <div className="p-2">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{name}</h3>
                    <p>{price}</p>
                </div>
                <p className="text-gray-500 text-sm mt-1">{description}</p>
                <div className="border-b border-gray-300 my-2"></div>
                <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1">
                        <Star size={16} fill="gold" color="gold" /><p>{rating}</p>
                    </span>
                    <span className="flex items-center gap-1">
                        <Clock size={16} /><p>{time}</p>
                    </span>
                    <span className="flex items-center gap-1">
                        <MapPin size={16} /><p>{distance}</p>
                    </span>
                </div>
                <button className="mt-5 bg-orange-500 text-white px-4 py-2 rounded-xl w-full">Order Now</button>
            </div>
        </div>
    );
};

export default RestaurantCard;
