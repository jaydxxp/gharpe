import { ChevronDown, MapPin, Search, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
interface City {
  name: string;
  enabled: boolean;
}
export default function Header()
{
const KARNATAKA_CITIES: Record<string, City> = {
  bangalore: { name: 'Bangalore', enabled: true },
  mysore: { name: 'Mysore', enabled: false },
  mangalore: { name: 'Mangalore', enabled: false },
  hubli: { name: 'Hubli', enabled: false },
  belgaum: { name: 'Belgaum', enabled: false },
  dharwad: { name: 'Dharwad', enabled: false },
  tumkur: { name: 'Tumkur', enabled: false },
  bellary: { name: 'Bellary', enabled: false },
  gulbarga: { name: 'Gulbarga', enabled: false },
  shimoga: { name: 'Shimoga', enabled: false },
};
    const [searchQuery, setSearchQuery] = useState<string>('');
    const locationDropdownRef = useRef<HTMLDivElement>(null);
    const [selectedCity, setSelectedCity] = useState<string>('bangalore');
    const currentCity: City = KARNATAKA_CITIES[selectedCity];
    const [showLocationDropdown, setShowLocationDropdown] = useState<boolean>(false);
    

      useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
          if (locationDropdownRef.current && !locationDropdownRef.current.contains(event.target as Node)) {
            setShowLocationDropdown(false);
          }
        };
    
        if (showLocationDropdown) {
          document.addEventListener('mousedown', handleClickOutside);
        }
    
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
      }, [showLocationDropdown]);
    
      const handleCitySelect = (cityKey: string): void => {
        if (KARNATAKA_CITIES[cityKey].enabled) {
          setSelectedCity(cityKey);
          setShowLocationDropdown(false);
        }
      };
    return <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center justify-between gap-2 px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
    
            <div className="shrink-0">
                <Link href={"/"}>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">Ghar pe</h1>
                </Link>
            </div>

         
            <div className="hidden md:flex flex-1 max-w-3xl">
              <div className="flex items-center bg-white border-2 border-gray-200 rounded-xl overflow-hidden focus-within:border-blue-500 transition-colors w-full">
           
                <div className="relative shrink-0 border-r border-gray-200" ref={locationDropdownRef}>
                  <button
                    onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                    className="flex items-center gap-2 px-3 md:px-4 py-2.5 md:py-3 hover:bg-gray-50 transition-colors"
                  >
                    <MapPin className="w-5 h-5 text-red-500 shrink-0" />
                    <span className="font-medium text-gray-700 text-sm md:text-base">{currentCity.name}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform shrink-0 ${showLocationDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  {showLocationDropdown && (
                    <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 min-w-48 py-2 z-50 max-h-[60vh] overflow-y-auto">
                      {Object.entries(KARNATAKA_CITIES).map(([key, city]) => (
                        <button
                          key={key}
                          onClick={() => handleCitySelect(key)}
                          disabled={!city.enabled}
                          className={`w-full text-left px-4 py-2 transition-colors text-sm sm:text-base ${
                            city.enabled
                              ? 'hover:bg-blue-50 cursor-pointer text-gray-800'
                              : 'cursor-not-allowed text-gray-400'
                          } ${selectedCity === key ? 'bg-blue-100 font-semibold' : ''}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{city.name}</span>
                            {!city.enabled && (
                              <span className="text-xs text-gray-400">Coming Soon</span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

  
                <div className="flex-1 relative min-w-0">
                  <Search className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="What are you looking for?"
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 md:pl-12 pr-3 md:pr-4 py-2.5 md:py-3 focus:outline-none text-sm md:text-base"
                  />
                </div>
              </div>
            </div>

               <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
              <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors text-xs sm:text-sm md:text-base">
                <User className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden lg:inline">Login</span>
              </button>
              <button className="px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap">
                Sign Up
              </button>
            </div>
          </div>

       
          <div className="md:hidden px-3 pb-3">
            <div className="flex gap-2">
             
              <div className="relative" ref={locationDropdownRef}>
                <button
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="flex items-center gap-1 px-3 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-colors shrink-0"
                >
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  <span className="font-medium text-gray-700 text-xs truncate max-w-[70px]">{currentCity.name}</span>
                  <ChevronDown className={`w-3 h-3 text-gray-600 transition-transform shrink-0 ${showLocationDropdown ? 'rotate-180' : ''}`} />
                </button>

               
                {showLocationDropdown && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 min-w-[180px] py-2 z-50 max-h-[60vh] overflow-y-auto">
                    {Object.entries(KARNATAKA_CITIES).map(([key, city]) => (
                      <button
                        key={key}
                        onClick={() => handleCitySelect(key)}
                        disabled={!city.enabled}
                        className={`w-full text-left px-3 py-2 transition-colors text-sm ${
                          city.enabled
                            ? 'hover:bg-blue-50 cursor-pointer text-gray-800'
                            : 'cursor-not-allowed text-gray-400'
                        } ${selectedCity === key ? 'bg-blue-100 font-semibold' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{city.name}</span>
                          {!city.enabled && (
                            <span className="text-xs text-gray-400">Coming Soon</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </header>
}