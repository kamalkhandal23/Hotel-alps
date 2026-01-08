import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { 
  Wifi, 
  Coffee, 
  Car, 
  Utensils, 
  Dumbbell, 
  Waves,
  Mountain,
  Star
} from 'lucide-react';

export function Home() {
  const rooms = [
    {
      name: 'Deluxe Room',
      image: 'https://images.unsplash.com/photo-1725962479542-1be0a6b0d444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJvb20lMjBiZWRyb29tfGVufDF8fHx8MTc2Nzc5MTc5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹3,500',
      description: 'Comfortable room with mountain views'
    },
    {
      name: 'Premium Suite',
      image: 'https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwcm9vbXxlbnwxfHx8fDE3Njc2OTM4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹6,500',
      description: 'Spacious suite with premium amenities'
    },
    {
      name: 'Family Room',
      image: 'https://images.unsplash.com/photo-1629996375193-9db2451bfe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHJlc29ydCUyMHZpZXd8ZW58MXx8fHwxNzY3Nzc1NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹5,000',
      description: 'Perfect for families with extra space'
    }
  ];

  const amenities = [
    { icon: Wifi, name: 'Free Wi-Fi' },
    { icon: Coffee, name: 'Complimentary Breakfast' },
    { icon: Car, name: 'Free Parking' },
    { icon: Utensils, name: 'Restaurant' },
    { icon: Dumbbell, name: 'Fitness Center' },
    { icon: Waves, name: 'Spa & Wellness' },
    { icon: Mountain, name: 'Mountain Views' },
    { icon: Star, name: '24/7 Service' }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1682221568203-16f33b35e57d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvYmJ5JTIwbHV4dXJ5fGVufDF8fHx8MTc2NzcwMDc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1640108930193-76941e385e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3NzU2MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1629996375193-9db2451bfe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHJlc29ydCUyMHZpZXd8ZW58MXx8fHwxNzY3Nzc1NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    'https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwcm9vbXxlbnwxfHx8fDE3Njc2OTM4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1673378700788-574834c04f64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3Njc3ODk0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Alps Hotel Dalhousie"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl mb-6">
            Welcome to Alps Hotel Dalhousie
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Experience luxury and serenity in the heart of the Himalayas
          </p>
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6">
            Book Your Stay
          </Button>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">
              Your Himalayan Retreat
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nestled in the picturesque hills of Dalhousie, Alps Hotel offers the perfect blend of 
              luxury, comfort, and natural beauty. Wake up to breathtaking mountain views, indulge in 
              world-class amenities, and create unforgettable memories in this tranquil paradise.
            </p>
          </div>
        </div>
      </section>

      {/* Room Highlights */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Our Rooms</h2>
            <p className="text-lg text-gray-600">Comfort meets elegance in every room</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-2 text-gray-900">{room.name}</h3>
                  <p className="text-gray-600 mb-4">{room.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl text-emerald-700">{room.price}<span className="text-base text-gray-500">/night</span></span>
                    <Link to="/rooms">
                      <Button variant="outline" className="border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/rooms">
              <Button size="lg" className="bg-emerald-700 hover:bg-emerald-800">
                View All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-16 md:py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Premium Amenities</h2>
            <p className="text-lg text-gray-600">Everything you need for a perfect stay</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-lg hover:shadow-md transition-shadow">
                <amenity.icon size={40} className="text-emerald-600 mb-4" />
                <span className="text-gray-800">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Gallery</h2>
            <p className="text-lg text-gray-600">Glimpse into our beautiful spaces</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ready to Experience Paradise?</h2>
          <p className="text-xl mb-8 text-emerald-100">Book your stay at Alps Hotel Dalhousie today</p>
          <Button size="lg" className="bg-white text-emerald-900 hover:bg-gray-100 text-lg px-8 py-6">
            Book Now
          </Button>
        </div>
      </section>
    </div>
  );
}
