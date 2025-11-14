import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import { Hotel } from '../../types';
import Button from '../ui/Button';

interface HotelCardProps {
  hotel: Hotel;
  featured?: boolean;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, featured = false }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-lg shadow-md overflow-hidden ${
        featured ? 'border-2 border-secondary-400' : ''
      }`}
    >
      <div className="relative">
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          className="w-full h-48 sm:h-64 object-cover"
        />
        
        {featured && (
          <div className="absolute top-0 right-0 bg-secondary-500 text-white px-3 py-1 text-sm font-semibold">
            Featured
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
          <h3 className="text-white text-lg font-semibold truncate">{hotel.name}</h3>
          <div className="flex items-center text-white space-x-1">
            <MapPin size={14} />
            <span className="text-sm">{hotel.location}</span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-5 h-5 fill-current text-secondary-500" />
            <span className="font-semibold">{hotel.rating.toFixed(1)}</span>
            <span className="text-neutral-500 text-sm">({hotel.reviews.length} reviews)</span>
          </div>
          <div className="text-primary-700">
            <span className="font-semibold text-lg">${hotel.price}</span>
            <span className="text-neutral-500 text-sm">/night</span>
          </div>
        </div>
        
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
          {hotel.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <span 
              key={index} 
              className="text-xs bg-neutral-100 text-neutral-700 px-2 py-1 rounded-full"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="text-xs bg-neutral-100 text-neutral-700 px-2 py-1 rounded-full">
              +{hotel.amenities.length - 3} more
            </span>
          )}
        </div>
        
        <Link to={`/hotel/${hotel.id}`}>
          <Button variant={featured ? 'secondary' : 'primary'} fullWidth>
            View Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default HotelCard;