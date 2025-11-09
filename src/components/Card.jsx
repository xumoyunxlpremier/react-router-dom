import React from "react";
import { NavLink } from "react-router-dom";

export default function Card({ country }) {
    return (
        <NavLink
            to={`/${country.name.common}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
        >
            <img
                src={country.flags.png}
                alt={country.name.common}
                className="w-full h-40 object-cover"
            />
            <div className="p-4">
                <h3 className="text-lg font-bold mb-2">{country.name.common}</h3>
                <p className="text-sm text-gray-600">
                    <span className="font-semibold">Region:</span> {country.region}
                </p>
                <p className="text-sm text-gray-600">
                    <span className="font-semibold">Capital:</span> {country.capital}
                </p>
            </div>
        </NavLink>
    );
}