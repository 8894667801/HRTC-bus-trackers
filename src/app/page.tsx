"use client";

import { useState, useMemo } from "react";
import busData from "@/data/data.json";

interface BusRoute {
  id: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  busType: string;
  fare: number;
  duration: string;
  busNumber: string;
  via: string;
}

const routes: BusRoute[] = busData.routes;

// Extract unique city names
const allCities = Array.from(
  new Set(routes.flatMap((r) => [r.from, r.to]))
).sort();

function getBusTypeColor(type: string) {
  switch (type) {
    case "Himsuta Volvo":
      return {
        bg: "bg-purple-50",
        border: "border-purple-200",
        text: "text-purple-700",
        badge: "bg-purple-100 text-purple-800",
        icon: "🌟",
      };
    case "Him-Gaurav AC":
      return {
        bg: "bg-blue-50",
        border: "border-blue-200",
        text: "text-blue-700",
        badge: "bg-blue-100 text-blue-800",
        icon: "❄️",
      };
    default:
      return {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-700",
        badge: "bg-hrtc-green-100 text-green-800",
        icon: "🚌",
      };
  }
}

function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${period}`;
}

export default function Home() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const results = useMemo(() => {
    if (!hasSearched || !fromCity || !toCity) return [];
    return routes
      .filter(
        (r) =>
          r.from.toLowerCase() === fromCity.toLowerCase() &&
          r.to.toLowerCase() === toCity.toLowerCase()
      )
      .sort((a, b) => a.departure.localeCompare(b.departure));
  }, [hasSearched, fromCity, toCity]);

  const handleSearch = () => {
    if (!fromCity || !toCity) return;
    setIsSearching(true);
    // Simulate a brief loading state for UX polish
    setTimeout(() => {
      setHasSearched(true);
      setIsSearching(false);
      // Scroll to results
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 600);
  };

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
    setHasSearched(false);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-hrtc-green shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                <span className="text-hrtc-green font-bold text-lg">H</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">
                  HRTC
                </h1>
                <p className="text-green-200 text-xs hidden sm:block">
                  Himachal Road Transport Corporation
                </p>
              </div>
            </div>
            <nav className="flex items-center gap-4 sm:gap-6">
              <a
                href="#"
                className="text-green-100 hover:text-white text-sm font-medium transition-colors"
              >
                Schedules
              </a>
              <a
                href="#"
                className="text-green-100 hover:text-white text-sm font-medium transition-colors hidden sm:inline"
              >
                Routes
              </a>
              <a
                href="#"
                className="text-green-100 hover:text-white text-sm font-medium transition-colors hidden sm:inline"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-hrtc-green via-hrtc-green-dark to-emerald-900 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-200 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Tagline */}
          <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-green-200 text-sm font-medium">
                Live Schedule Tracker
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              Travel Across{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-200">
                Himachal Pradesh
              </span>
            </h2>
            <p className="text-green-200 text-base sm:text-lg max-w-2xl mx-auto">
              Find bus schedules from Chandigarh & Mohali to all 12 districts of
              Himachal Pradesh and beyond.
            </p>
          </div>

          {/* Search Card */}
          <div
            className="max-w-4xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                {/* From */}
                <div className="relative">
                  <label
                    htmlFor="from-select"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-hrtc-green"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <circle cx="12" cy="12" r="3" strokeWidth="2" />
                        <path
                          strokeLinecap="round"
                          strokeWidth="2"
                          d="M12 2v4m0 12v4m10-10h-4M6 12H2"
                        />
                      </svg>
                      From
                    </span>
                  </label>
                  <select
                    id="from-select"
                    value={fromCity}
                    onChange={(e) => {
                      setFromCity(e.target.value);
                      setHasSearched(false);
                    }}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 text-gray-800 font-medium focus:border-hrtc-green focus:ring-2 focus:ring-hrtc-green/20 focus:bg-white transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Origin</option>
                    {allCities.map((city) => (
                      <option key={`from-${city}`} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Swap Button (visible on sm+) */}
                <div className="hidden sm:flex lg:hidden justify-center -mt-2">
                  <button
                    onClick={handleSwap}
                    className="w-10 h-10 rounded-full bg-hrtc-green-50 border-2 border-hrtc-green-200 hover:bg-hrtc-green hover:text-white text-hrtc-green transition-all flex items-center justify-center"
                    title="Swap cities"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                      />
                    </svg>
                  </button>
                </div>

                {/* To */}
                <div className="relative">
                  <label
                    htmlFor="to-select"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-red-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      To
                    </span>
                  </label>
                  <select
                    id="to-select"
                    value={toCity}
                    onChange={(e) => {
                      setToCity(e.target.value);
                      setHasSearched(false);
                    }}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 text-gray-800 font-medium focus:border-hrtc-green focus:ring-2 focus:ring-hrtc-green/20 focus:bg-white transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select Destination</option>
                    {allCities.map((city) => (
                      <option key={`to-${city}`} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div className="relative">
                  <label
                    htmlFor="date-select"
                    className="block text-sm font-semibold text-gray-700 mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-hrtc-green"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      Date
                    </span>
                  </label>
                  <input
                    id="date-select"
                    type="date"
                    value={searchDate || today}
                    onChange={(e) => setSearchDate(e.target.value)}
                    min={today}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 text-gray-800 font-medium focus:border-hrtc-green focus:ring-2 focus:ring-hrtc-green/20 focus:bg-white transition-all cursor-pointer"
                  />
                </div>

                {/* Search Button */}
                <div className="sm:col-span-2 lg:col-span-4">
                  <button
                    id="search-button"
                    onClick={handleSearch}
                    disabled={!fromCity || !toCity || isSearching}
                    className="w-full py-3.5 bg-gradient-to-r from-hrtc-green to-hrtc-green-dark hover:from-hrtc-green-dark hover:to-hrtc-green text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSearching ? (
                      <>
                        <svg
                          className="animate-spin w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                        Searching...
                      </>
                    ) : (
                      <>
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          />
                        </svg>
                        Search Buses
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Swap button for mobile */}
              <div className="flex sm:hidden justify-center -mt-1 mb-2">
                <button
                  onClick={handleSwap}
                  className="text-sm text-hrtc-green font-medium hover:underline flex items-center gap-1"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                    />
                  </svg>
                  Swap cities
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
              fill="#f9fafb"
            />
          </svg>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Results Header */}
        {hasSearched && (
          <div className="mb-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {fromCity}{" "}
                  <span className="text-hrtc-green mx-2">→</span> {toCity}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {results.length > 0
                    ? `${results.length} bus${results.length !== 1 ? "es" : ""} found`
                    : "No buses found"}
                </p>
              </div>
              {results.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {["All", "Ordinary", "Him-Gaurav AC", "Himsuta Volvo"].map(
                    (type) => {
                      const count =
                        type === "All"
                          ? results.length
                          : results.filter((r) => r.busType === type).length;
                      if (count === 0 && type !== "All") return null;
                      return (
                        <span
                          key={type}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                        >
                          {type} ({count})
                        </span>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bus Result Cards */}
        {hasSearched && results.length > 0 && (
          <div className="space-y-4">
            {results.map((bus) => {
              const colors = getBusTypeColor(bus.busType);
              return (
                <div
                  key={bus.id}
                  className={`result-card bg-white rounded-2xl shadow-md hover:shadow-xl border-l-4 ${colors.border} transition-all duration-300 opacity-0 animate-fade-in-up overflow-hidden`}
                >
                  <div className="p-4 sm:p-6">
                    {/* Top row: Bus type badge + bus number */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{colors.icon}</span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${colors.badge}`}
                        >
                          {bus.busType}
                        </span>
                      </div>
                      <span className="text-sm text-gray-400 font-mono">
                        {bus.busNumber}
                      </span>
                    </div>

                    {/* Main content: Departure → Arrival */}
                    <div className="flex items-center gap-3 sm:gap-6 mb-4">
                      {/* Departure */}
                      <div className="text-center min-w-[70px]">
                        <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                          {formatTime(bus.departure).split(" ")[0]}
                        </p>
                        <p className="text-xs font-semibold text-gray-500 uppercase">
                          {formatTime(bus.departure).split(" ")[1]}
                        </p>
                        <p className="text-sm text-gray-600 mt-1 font-medium">
                          {bus.from}
                        </p>
                      </div>

                      {/* Journey Line */}
                      <div className="flex-1 flex flex-col items-center px-2">
                        <span className="text-xs font-semibold text-gray-400 mb-1">
                          {bus.duration}
                        </span>
                        <div className="w-full flex items-center gap-1">
                          <div className="w-2.5 h-2.5 rounded-full bg-hrtc-green flex-shrink-0"></div>
                          <div className="flex-1 h-0.5 bg-gradient-to-r from-hrtc-green via-gray-300 to-red-400 relative">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                              <span className="text-sm">🚌</span>
                            </div>
                          </div>
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400 flex-shrink-0"></div>
                        </div>
                        <span className="text-xs text-gray-400 mt-1 truncate max-w-full">
                          via {bus.via}
                        </span>
                      </div>

                      {/* Arrival */}
                      <div className="text-center min-w-[70px]">
                        <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                          {formatTime(bus.arrival).split(" ")[0]}
                        </p>
                        <p className="text-xs font-semibold text-gray-500 uppercase">
                          {formatTime(bus.arrival).split(" ")[1]}
                        </p>
                        <p className="text-sm text-gray-600 mt-1 font-medium">
                          {bus.to}
                        </p>
                      </div>
                    </div>

                    {/* Bottom row: Fare + Book button */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <span className="text-sm text-gray-500">
                          Estimated Fare
                        </span>
                        <p className="text-xl sm:text-2xl font-bold text-hrtc-green">
                          ₹{bus.fare}
                        </p>
                      </div>
                      <button className="px-5 py-2.5 bg-hrtc-green hover:bg-hrtc-green-dark text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg text-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* No Results */}
        {hasSearched && results.length === 0 && (
          <div className="text-center py-16 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-50 mb-6">
              <svg
                className="w-12 h-12 text-hrtc-green/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No Direct Routes Found
            </h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              We couldn&apos;t find any direct buses from{" "}
              <strong>{fromCity}</strong> to <strong>{toCity}</strong>. Try
              searching for a connecting route via Chandigarh or Shimla.
            </p>
            <button
              onClick={() => {
                setHasSearched(false);
                setFromCity("");
                setToCity("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3 bg-hrtc-green hover:bg-hrtc-green-dark text-white font-semibold rounded-xl transition-all"
            >
              Try Another Search
            </button>
          </div>
        )}

        {/* Initial State — Popular Routes */}
        {!hasSearched && (
          <div className="animate-fade-in">
            <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
              🚌 Popular Routes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  from: "Chandigarh",
                  to: "Delhi",
                  emoji: "🏙️",
                  count: routes.filter(
                    (r) => r.from === "Chandigarh" && r.to === "Delhi"
                  ).length,
                },
                {
                  from: "Chandigarh",
                  to: "Shimla",
                  emoji: "🏔️",
                  count: routes.filter(
                    (r) => r.from === "Chandigarh" && r.to === "Shimla"
                  ).length,
                },
                {
                  from: "Mohali",
                  to: "Hamirpur",
                  emoji: "🌄",
                  count: routes.filter(
                    (r) => r.from === "Mohali" && r.to === "Hamirpur"
                  ).length,
                },
                {
                  from: "Chandigarh",
                  to: "Kullu",
                  emoji: "🏞️",
                  count: routes.filter(
                    (r) => r.from === "Chandigarh" && r.to === "Kullu"
                  ).length,
                },
                {
                  from: "Chandigarh",
                  to: "Kangra",
                  emoji: "⛰️",
                  count: routes.filter(
                    (r) => r.from === "Chandigarh" && r.to === "Kangra"
                  ).length,
                },
                {
                  from: "Chandigarh",
                  to: "Mandi",
                  emoji: "🌲",
                  count: routes.filter(
                    (r) => r.from === "Chandigarh" && r.to === "Mandi"
                  ).length,
                },
              ].map((route) => (
                <button
                  key={`${route.from}-${route.to}`}
                  onClick={() => {
                    setFromCity(route.from);
                    setToCity(route.to);
                    setHasSearched(false);
                  }}
                  className="group bg-white rounded-xl p-4 shadow-sm hover:shadow-lg border border-gray-100 hover:border-hrtc-green/30 transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{route.emoji}</span>
                    <div>
                      <p className="font-semibold text-gray-800 group-hover:text-hrtc-green transition-colors">
                        {route.from} → {route.to}
                      </p>
                      <p className="text-sm text-gray-400">
                        {route.count} buses daily
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-hrtc-green rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">H</span>
                </div>
                <span className="text-white font-bold">
                  HRTC Bus Tracker
                </span>
              </div>
              <p className="text-sm">
                Himachal Road Transport Corporation — Connecting the hills since
                1974. Track bus schedules across all 12 districts of Himachal
                Pradesh.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-hrtc-green transition-colors">
                    Bus Schedules
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-hrtc-green transition-colors">
                    Route Map
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-hrtc-green transition-colors">
                    Fare Calculator
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-hrtc-green transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>📍 HRTC Main Office, Shimla, HP 171001</li>
                <li>📞 +91 177 265 6930</li>
                <li>📧 info@hrtchp.com</li>
                <li>🌐 www.hrtchp.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
            <p>
              © {new Date().getFullYear()} HRTC Bus Schedule Tracker. Built for
              the people of Himachal Pradesh. 🏔️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
