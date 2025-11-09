import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CountryDetail from "./pages/CountryDetail";

export default function App() {
    return (
        <div className="min-h-screen bg-gray-100 text-gray-900">
            <header className="shadow-md py-6 bg-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-2xl font-bold text-center">Where in the world?</h1>
                </div>
            </header>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/:countryName" element={<CountryDetail />} />
            </Routes>
        </div>
    );
}