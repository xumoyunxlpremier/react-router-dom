import React, { useState, useEffect } from "react";
import Card from "../components/Card";

export default function Home() {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,flags,region,capital")
            .then((res) => res.json())
            .then((data) => {
                setCountries(data);
                setLoading(false);
            });
    }, []);

    function SkeletonCard() {
        return (
            <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div className="w-full h-40 bg-gray-200"></div>
                <div className="p-4 space-y-3">
                    <div className="h-5 bg-gray-200 rounded "></div>
                    <div className="h-4 bg-gray-200 rounded "></div>
                    <div className="h-4 bg-gray-200 rounded "></div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <SkeletonCard key={num} />
                    ))}
                </div>
            </main>
        );
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {countries.map((country) => (
                    <Card key={country.name.common} country={country} />
                ))}
            </div>
        </main>
    );
}