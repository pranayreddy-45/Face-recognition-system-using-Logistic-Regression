import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, Users } from 'lucide-react';
import { format } from 'date-fns';
import { LOCATIONS } from '../../data/mockData';
import Button from '../ui/Button';
import Input from '../ui/Input';

const SearchForm: React.FC = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [checkOut, setCheckOut] = useState(format(new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'));
  const [guests, setGuests] = useState(2);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [filteredLocations, setFilteredLocations] = useState<string[]>(LOCATIONS);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocation(value);
    
    // Filter locations based on input
    const filtered = LOCATIONS.filter(loc => 
      loc.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredLocations(filtered);
    
    if (value) {
      setShowLocationDropdown(true);
    } else {
      setShowLocationDropdown(false);
    }
  };

  const handleLocationSelect = (loc: string) => {
    setLocation(loc);
    setShowLocationDropdown(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Navigate to search results with query params
    navigate(`/hotels?location=${encodeURIComponent(location)}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`);
  };

  return (
    <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-lg p-4 md:p-6 w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative md:col-span-2">
          <div className="flex items-center border rounded-md p-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500">
            <Search className="text-neutral-400 mr-2" size={20} />
            <Input
              type="text"
              placeholder="Where are you going?"
              value={location}
              onChange={handleLocationChange}
              onFocus={() => setShowLocationDropdown(true)}
              onBlur={() => setTimeout(() => setShowLocationDropdown(false), 200)}
              className="border-none focus:ring-0 p-0 w-full"
            />
          </div>
          
          {showLocationDropdown && filteredLocations.length > 0 && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-neutral-200 rounded-md shadow-lg max-h-60 overflow-auto">
              {filteredLocations.map((loc, index) => (
                <div
                  key={index}
                  className="px-4 py-2 hover:bg-neutral-100 cursor-pointer"
                  onMouseDown={() => handleLocationSelect(loc)}
                >
                  <div className="flex items-center">
                    <MapPin size={16} className="text-neutral-400 mr-2" />
                    {loc}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center border rounded-md p-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500">
          <Calendar className="text-neutral-400 mr-2" size={20} />
          <Input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            min={format(new Date(), 'yyyy-MM-dd')}
            className="border-none focus:ring-0 p-0 w-full"
          />
        </div>

        <div className="flex items-center border rounded-md p-3 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500">
          <Users className="text-neutral-400 mr-2" size={20} />
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="border-none bg-transparent focus:ring-0 w-full"
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="mt-4">
        <Button type="submit" size="lg" fullWidth className="font-semibold">
          Search Hotels
        </Button>
      </div>
    </form>
  );
};

export default SearchForm;