import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function CountryDetail() {
    const { countryName } = useParams();
    const navigate = useNavigate();
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
            .then((res) => res.json())
            .then((data) => {
                setCountry(data[0]);
                setLoading(false);
            });
    }, [countryName]);

    function handleBack() {
        navigate(-1);
    }

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8 animate-pulse">
                <div className="mb-8 w-24 h-10 bg-gray-200 rounded"></div>
                <div className="flex flex-col lg:flex-row gap-12">
                    <div className="w-full lg:w-1/2 h-72 bg-gray-200 rounded"></div>
                    <div className="flex-1 space-y-4">
                        <div className="h-8 w-1/3 bg-gray-200 rounded"></div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    let displayNativeName = country.name.common;
    if (country.name.nativeName) {
        const nativeNames = Object.values(country.name.nativeName);
        if (nativeNames.length > 0) {
            displayNativeName = nativeNames[0].common;
        }
    }

    let currencies = "N/A";
    if (country.currencies) {
        const currencyList = Object.values(country.currencies).map((c) => c.name);
        currencies = currencyList.join(", ");
    }

    let languages = "N/A";
    if (country.languages) {
        const languageList = Object.values(country.languages);
        languages = languageList.join(", ");
    }

    let capital = "";
    if (country.capital && country.capital[0]) {
        capital = country.capital[0];
    }

    let topDomain = "";
    if (country.tld && country.tld[0]) {
        topDomain = country.tld[0];
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <button
                onClick={handleBack}
                className="mb-8 px-6 py-2 bg-white shadow-md rounded-md hover:bg-gray-100 transition"
            >
                ← Back
            </button>

            <div className="flex flex-col lg:flex-row gap-12">
                <img
                    src={country.flags.png}
                    alt={country.name.common}
                    className="w-full lg:w-1/2 rounded-md shadow-md"
                />

                <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-6">{country.name.common}</h2>

                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                            <p>
                                <strong>Native Name:</strong> {displayNativeName}
                            </p>
                            <p>
                                <strong>Population:</strong> {country.population.toLocaleString()}
                            </p>
                            <p>
                                <strong>Region:</strong> {country.region}
                            </p>
                            <p>
                                <strong>Sub Region:</strong> {country.subregion}
                            </p>
                            <p>
                                <strong>Capital:</strong> {capital}
                            </p>
                        </div>

                        <div className="space-y-2">
                            <p>
                                <strong>Top Level Domain:</strong> {topDomain}
                            </p>
                            <p>
                                <strong>Currencies:</strong> {currencies}
                            </p>
                            <p>
                                <strong>Languages:</strong> {languages}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}