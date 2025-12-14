"use client";

import { useState } from "react";
import { Star, MapPin } from "lucide-react";
import Header from "@/components/Header";
interface Types{
  name:string,
  location:string,
  rating:number,
  jobs:number,
  services:string[],
  images:string[]
}

const salonData: { [key: string]: Types} = {
  "viraj-salon": {
    name: "Viraj Salons",
    location: "Santacruz, Mumbai pune road, Mumbai",
    rating: 4.4,
    jobs: 88,
    services: ["Hair", "Skin", "Massage"],
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400",
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400",
      "https://images.unsplash.com/photo-1595475207225-428b62bda831?w=400",
    ],
  },
  "dhanraj-salon": {
    name: "Dhanraj Salons",
    location: "Andheri West, Mumbai",
    rating: 4.7,
    jobs: 120,
    services: ["Hair", "Skin", "Spa"],
    images: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400",
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400",
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400",
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400",
      "https://images.unsplash.com/photo-1595475207225-428b62bda831?w=400",
    ],
  },
};

const timeSlots = [
  { id: 1, time: "10am", available: true },
  { id: 2, time: "11am", available: true },
  { id: 3, time: "12pm", available: true },
  { id: 4, time: "1pm", available: true },
  { id: 5, time: "2pm", available: true },
  { id: 6, time: "3pm", available: true },
  { id: 7, time: "4pm", available: true },
  { id: 8, time: "5pm", available: true },
  { id: 9, time: "6pm", available: true },
  { id: 10, time: "7pm", available: true },
];


const generateCalendarDays = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const days = [];


  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return days;
};

const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

export default function SalonBookingPage({ params }: { params: { id: string } }) {
  const [selectedDate, setSelectedDate] = useState<number | null>(new Date().getDate());
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const salon = salonData[params.id] || salonData["viraj-salon"];
  const calendarDays = generateCalendarDays();
  const currentMonth = monthNames[new Date().getMonth()];
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    
      <Header />

      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        <div className="max-w-7xl mx-auto">

    
          <div className="mb-4 sm:mb-6 lg:mb-8 animate-fade-in">
            <div className="flex gap-2 sm:gap-3 md:gap-4 overflow-x-auto pb-3 sm:pb-4 scrollbar-hide">
              {salon.images.map((image: string, index: number) => (
                <div
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    activeImageIndex === index
                      ? "ring-2 sm:ring-4 ring-blue-600 scale-105"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt={`Salon ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

   
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
 
            <div className="lg:col-span-1 animate-slide-right">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 shadow-lg">
                <h3 className="text-center font-bold mb-4 sm:mb-6 text-base sm:text-lg text-gray-800">
                  {currentMonth}
                </h3>

           
                <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3 sm:mb-4">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                    <div key={day} className="text-center text-gray-500 text-xs sm:text-sm font-medium">
                      {day}
                    </div>
                  ))}
                </div>

        
                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                  {calendarDays.map((day, index) => (
                    <button
                      key={index}
                      onClick={() => day && setSelectedDate(day)}
                      disabled={!day || day < new Date().getDate()}
                      className={`
                        aspect-square rounded-lg flex items-center justify-center text-xs sm:text-sm font-medium
                        transition-all duration-300 transform hover:scale-110
                        ${!day ? "invisible" : ""}
                        ${day && day < new Date().getDate() ? "text-gray-300 cursor-not-allowed" : ""}
                        ${day === selectedDate
                          ? "bg-blue-600 text-white scale-110 shadow-lg"
                          : "hover:bg-gray-100 text-gray-800"
                        }
                      `}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <div className="mt-3 sm:mt-4 text-center text-gray-500 text-xs sm:text-sm">
                  {currentYear}
                </div>
              </div>
            </div>

          
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 animate-slide-left">
           
              <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-0 mb-4 sm:mb-6">
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-gray-800">{salon.name}</h2>
                    <p className="text-gray-600 flex items-center gap-2 text-sm sm:text-base">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="line-clamp-2">{salon.location}</span>
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mt-2 sm:mt-3">
                      {salon.services.map((service: string) => (
                        <span key={service} className="text-gray-500 text-xs sm:text-sm border border-gray-300 px-2 sm:px-3 py-1 rounded-full">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 sm:text-right">
                    <div className="bg-yellow-500 text-black px-2 sm:px-3 py-1 rounded-full flex items-center gap-1 font-bold text-sm sm:text-base">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                      {salon.rating}
                    </div>
                    <div className="text-gray-600 text-xs sm:text-sm border border-gray-300 px-2 sm:px-3 py-1 rounded-full">
                      {salon.jobs} Jobs
                    </div>
                  </div>
                </div>

            
                <div>
                  <h3 className="text-base sm:text-lg lg:text-xl font-bold mb-3 sm:mb-4 text-gray-800">Select Appointment Timing</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.id}
                        onClick={() => setSelectedTime(slot.id)}
                        disabled={!slot.available}
                        className={`
                          py-2 sm:py-2.5 md:py-3 rounded-full font-medium text-xs sm:text-sm md:text-base
                          transition-all duration-300 transform hover:scale-105
                          ${selectedTime === slot.id
                            ? "bg-blue-600 text-white scale-105 shadow-lg"
                            : "border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white"
                          }
                          ${!slot.available ? "opacity-30 cursor-not-allowed" : ""}
                        `}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

     
              <button
                disabled={!selectedDate || !selectedTime}
                className={`
                  w-full py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg
                  transition-all duration-300 transform
                  ${selectedDate && selectedTime
                    ? "bg-blue-600 text-white hover:scale-105 hover:shadow-2xl hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }
                `}
              >
                Book appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-right {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-left {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.6s ease-out;
        }

        .animate-slide-right {
          animation: slide-right 0.7s ease-out;
        }

        .animate-slide-left {
          animation: slide-left 0.7s ease-out;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
