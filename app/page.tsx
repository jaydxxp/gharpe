"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";


interface City {
  name: string;
  enabled: boolean;
}

interface ServiceCategory {
  id: string;
  name: string;
  imageUrl: string;
  placesCount: number;
}

interface Salon {
  id: number;
  name: string;
  rating: number;
  imageUrl: string;
}

interface Spa {
  id: number;
  name: string;
  rating: number;
  imageUrl: string;
}


const KARNATAKA_CITIES: Record<string, City> = {
  bangalore: { name: 'Bangalore', enabled: true },
  mysore: { name: 'Mysore', enabled: true },
  mangalore: { name: 'Mangalore', enabled: false },
  hubli: { name: 'Hubli', enabled: false },
  belgaum: { name: 'Belgaum', enabled: false },
  dharwad: { name: 'Dharwad', enabled: false },
  tumkur: { name: 'Tumkur', enabled: false },
  bellary: { name: 'Bellary', enabled: false },
  gulbarga: { name: 'Gulbarga', enabled: false },
  shimoga: { name: 'Shimoga', enabled: false },
};

const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'haircut', name: 'Haircut', imageUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&h=400&fit=crop', placesCount: 17 },
  { id: 'spa', name: 'Spa', imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop', placesCount: 24 },
  { id: 'repair', name: 'Repair', imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop', placesCount: 12 },
  { id: 'parlours', name: 'Parlours', imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop', placesCount: 31 },
  { id: 'massage', name: 'Massage', imageUrl: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&h=400&fit=crop', placesCount: 19 },
  { id: 'salon', name: 'Salon', imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=400&fit=crop', placesCount: 28 },
];

const SALONS_DATA: Salon[] = [
  { id: 1, name: 'Viraj Salon', rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop' },
  { id: 2, name: 'Dhanraj Salon', rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop' },
  { id: 3, name: 'Yash Salon', rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=600&h=400&fit=crop' },
  { id: 4, name: 'Yashraj Salon', rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=400&fit=crop' },
];

const SPAS_DATA: Spa[] = [
  { id: 1, name: 'Andria Spa', rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop' },
  { id: 2, name: 'Waters Spa', rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop' },
  { id: 3, name: 'Grapescape Spa', rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&h=400&fit=crop' },
  { id: 4, name: 'Embassy Spa', rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&h=400&fit=crop' },
];

const SalonBookingApp: React.FC = () => {
  const router = useRouter();

  const [selectedCity] = useState<string>("bangalore");
  const [currentServiceIndex, setCurrentServiceIndex] = useState<number>(0);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const handleNextService = () => {
    const maxIndex = isMobile
      ? SERVICE_CATEGORIES.length - 1
      : SERVICE_CATEGORIES.length - 3;

    if (currentServiceIndex < maxIndex) {
      setCurrentServiceIndex((prev) => prev + 1);
    }
  };

  const handlePrevService = () => {
    if (currentServiceIndex > 0) {
      setCurrentServiceIndex((prev) => prev - 1);
    }
  };


  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) handleNextService();
    if (distance < -50) handlePrevService();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
 
<section className="mb-12">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-xl md:text-2xl font-bold text-gray-800">
      What are you looking for?
    </h2>
   
    <div className="hidden md:flex gap-2">
      <button
        onClick={handlePrevService}
        disabled={currentServiceIndex === 0}
        className="p-2 rounded-full bg-blue-600 text-white disabled:bg-gray-200 disabled:text-gray-400"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={handleNextService}
        disabled={
          currentServiceIndex >=
          (isMobile
            ? SERVICE_CATEGORIES.length - 1
            : SERVICE_CATEGORIES.length - 3)
        }
        className="p-2 rounded-full bg-blue-600 text-white disabled:bg-gray-200 disabled:text-gray-400"
      >
        <ChevronRight />
      </button>
    </div>
  </div>

  <div
    className="relative overflow-hidden"
    onTouchStart={handleTouchStart}
    onTouchMove={handleTouchMove}
    onTouchEnd={handleTouchEnd}
  >
    <div
      className="flex transition-transform duration-500 ease-in-out"
      style={{
        transform: `translateX(-${currentServiceIndex * 100}%)`,
      }}
    >
      {SERVICE_CATEGORIES.map((service) => (
        <div
          key={service.id}
          className="w-full md:w-1/3 flex-shrink-0 px-2"
        >
          <div className="relative h-56 md:h-64 rounded-2xl overflow-hidden shadow-md group">
            <img
              src={service.imageUrl}
              alt={service.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 p-4 md:p-6 text-white">
              <h3 className="text-lg md:text-2xl font-bold">
                {service.name}
              </h3>
              <p className="text-xs md:text-sm">
                {service.placesCount} Places →
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


      
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">
            Salons in {KARNATAKA_CITIES[selectedCity].name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SALONS_DATA.map((salon) => {
              const slug = salon.name.toLowerCase().replace(/\s+/g, "-");
              return (
                <button
                  key={salon.id}
                  type="button"
                  onClick={() => router.push(`/salon/${slug}`)}
                  className="bg-white rounded-2xl shadow-md overflow-hidden text-left cursor-pointer hover:shadow-lg transition"
                >
                  <img src={salon.imageUrl} className="h-48 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold">{salon.name}</h3>
                    ⭐ {salon.rating}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

     
        <section>
          <h2 className="text-2xl font-bold mb-6">
            Spas in {KARNATAKA_CITIES[selectedCity].name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPAS_DATA.map((spa) => {
              const slug = spa.name.toLowerCase().replace(/\s+/g, "-");
              return (
                <button
                  key={spa.id}
                  type="button"
                  onClick={() => router.push(`/salon/${slug}`)}
                  className="bg-white rounded-2xl shadow-md overflow-hidden text-left cursor-pointer hover:shadow-lg transition"
                >
                  <img src={spa.imageUrl} className="h-48 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold">{spa.name}</h3>
                    ⭐ {spa.rating}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default SalonBookingApp;
