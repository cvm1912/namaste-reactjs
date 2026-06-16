import React from "react";
import { Star, Clock, MapPin } from "lucide-react";

const RestaurantCard = ({ resData }) => {
    const { name, img, cuisines, rating, time, distance, price } = resData;

    return (
        <div className="restaurant-card border border-gray-200 rounded-xl shadow-md overflow-hidden">
            <img src={img} alt={name} className="w-full h-48 object-cover" />
            <div className="p-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <p className="text-sm text-gray-500">{price}</p>
                </div>
                <p className="text-gray-500 text-sm mt-1">{cuisines}</p>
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
                <button className="mt-3 bg-orange-500 text-white px-4 py-2 rounded-xl w-full">Order Now</button>
            </div>
        </div>
    );
};

export default RestaurantCard;
