import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Users, Maximize, Wifi, Coffee } from 'lucide-react';

export function Rooms() {
  const rooms = [
    {
      name: 'Deluxe Room',
      image: 'https://images.unsplash.com/photo-1725962479542-1be0a6b0d444?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJvb20lMjBiZWRyb29tfGVufDF8fHx8MTc2Nzc5MTc5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹3,500',
      capacity: '2 Guests',
      size: '250 sq ft',
      description: 'Our Deluxe Rooms offer a comfortable and cozy stay with stunning mountain views. Perfect for couples seeking a romantic getaway.',
      features: ['King Size Bed', 'Mountain View', 'En-suite Bathroom', 'Free Wi-Fi', 'Tea/Coffee Maker', 'LED TV']
    },
    {
      name: 'Premium Suite',
      image: 'https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwcm9vbXxlbnwxfHx8fDE3Njc2OTM4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹6,500',
      capacity: '3 Guests',
      size: '450 sq ft',
      description: 'Experience luxury in our Premium Suites featuring a separate living area, premium amenities, and panoramic mountain views.',
      features: ['Separate Living Room', 'Luxury Bathroom', 'Balcony', 'Mini Bar', 'Premium Toiletries', 'Work Desk']
    },
    {
      name: 'Family Room',
      image: 'https://images.unsplash.com/photo-1629996375193-9db2451bfe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHJlc29ydCUyMHZpZXd8ZW58MXx8fHwxNzY3Nzc1NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹5,000',
      capacity: '4 Guests',
      size: '400 sq ft',
      description: 'Spacious Family Rooms designed for comfort and convenience, perfect for families traveling with children.',
      features: ['Two Queen Beds', 'Extra Space', 'Kids Amenities', 'Large Bathroom', 'Sitting Area', 'Mountain View']
    },
    {
      name: 'Executive Suite',
      image: 'https://images.unsplash.com/photo-1682221568203-16f33b35e57d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvYmJ5JTIwbHV4dXJ5fGVufDF8fHx8MTc2NzcwMDc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹8,500',
      capacity: '2 Guests',
      size: '550 sq ft',
      description: 'The pinnacle of luxury, our Executive Suites offer unparalleled comfort, style, and breathtaking views.',
      features: ['Master Bedroom', 'Jacuzzi', 'Premium Balcony', 'Butler Service', 'Exclusive Toiletries', 'Living & Dining Area']
    },
    {
      name: 'Standard Room',
      image: 'https://images.unsplash.com/photo-1640108930193-76941e385e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3NzU2MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹2,500',
      capacity: '2 Guests',
      size: '200 sq ft',
      description: 'Comfortable and affordable, our Standard Rooms provide all the essentials for a pleasant stay.',
      features: ['Queen Size Bed', 'Basic Amenities', 'En-suite Bathroom', 'Free Wi-Fi', 'LED TV', 'Daily Housekeeping']
    },
    {
      name: 'Honeymoon Suite',
      image: 'https://images.unsplash.com/photo-1673378700788-574834c04f64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3Njc3ODk0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      price: '₹7,500',
      capacity: '2 Guests',
      size: '500 sq ft',
      description: 'Romance awaits in our specially designed Honeymoon Suite with romantic décor and special amenities.',
      features: ['Romantic Décor', 'Canopy Bed', 'Private Balcony', 'Rose Petals & Champagne', 'Couple Spa Access', 'Special Dining']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center bg-gradient-to-r from-emerald-800 to-emerald-600">
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl mb-4">Our Rooms & Suites</h1>
          <p className="text-lg md:text-xl text-emerald-100">
            Choose from our range of beautifully appointed accommodations
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {rooms.map((room, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                    <ImageWithFallback
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <CardContent className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl md:text-3xl mb-3 text-gray-900">{room.name}</h3>
                      
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Users size={18} className="text-emerald-600" />
                          <span>{room.capacity}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Maximize size={18} className="text-emerald-600" />
                          <span>{room.size}</span>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {room.description}
                      </p>

                      <div className="mb-6">
                        <h4 className="text-sm uppercase tracking-wide text-gray-500 mb-3">Features</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {room.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <span className="text-3xl text-emerald-700">{room.price}</span>
                        <span className="text-gray-500 ml-1">/night</span>
                      </div>
                      <Button className="bg-emerald-700 hover:bg-emerald-800">
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl mb-4 text-gray-900">Need Help Choosing?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our team is here to help you find the perfect room for your stay
          </p>
          <Button size="lg" className="bg-emerald-700 hover:bg-emerald-800">
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
}
