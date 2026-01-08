import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Award, Users, Heart, MapPin } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Heart,
      title: 'Hospitality',
      description: 'We treat every guest like family, ensuring warm and personalized service'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to providing the highest standards of luxury and comfort'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Supporting local communities and promoting sustainable tourism'
    },
    {
      icon: MapPin,
      title: 'Location',
      description: 'Perfectly situated to explore the beauty of Dalhousie and surroundings'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1673378700788-574834c04f64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMG1vdW50YWluc3xlbnwxfHx8fDE3Njc3ODk0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="About Alps Hotel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl mb-4">About Alps Hotel Dalhousie</h1>
          <p className="text-lg md:text-xl text-gray-100">
            Your home away from home in the Himalayas
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">Our Story</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Established in 2010, Alps Hotel Dalhousie has been a beacon of hospitality in the 
                  serene hills of Himachal Pradesh. Our journey began with a simple vision: to create 
                  a haven where travelers can escape the chaos of city life and immerse themselves in 
                  the tranquil beauty of the mountains.
                </p>
                <p>
                  Over the years, we have grown from a modest guesthouse to a premier luxury hotel, 
                  while maintaining the warmth and personal touch that our guests have come to cherish. 
                  Every corner of our property reflects our commitment to excellence and our deep 
                  respect for the natural beauty that surrounds us.
                </p>
                <p>
                  Today, Alps Hotel stands as a testament to sustainable luxury tourism, offering 
                  world-class amenities while preserving the pristine environment of Dalhousie. We 
                  take pride in being not just a hotel, but a memorable experience for every guest 
                  who walks through our doors.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square overflow-hidden rounded-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1682221568203-16f33b35e57d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGxvYmJ5JTIwbHV4dXJ5fGVufDF8fHx8MTc2NzcwMDc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hotel Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-lg mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1640108930193-76941e385e5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHJlc3RhdXJhbnQlMjBkaW5pbmd8ZW58MXx8fHwxNzY3NzU2MTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hotel Dining"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-lg col-span-2">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1629996375193-9db2451bfe61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMHJlc29ydCUyMHZpZXd8ZW58MXx8fHwxNzY3Nzc1NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Mountain View"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow">
                <value.icon size={48} className="text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Surroundings */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1632598024410-3d8f24daab57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHN1aXRlJTIwcm9vbXxlbnwxfHx8fDE3Njc2OTM4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Dalhousie Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl mb-6 text-gray-900">Location & Surroundings</h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Perched at an altitude of 6,460 feet, Dalhousie is a charming hill station known 
                  for its colonial architecture, pine-covered valleys, and mesmerizing views of the 
                  snow-capped Dhauladhar mountain range.
                </p>
                <p>
                  Alps Hotel is strategically located on Mall Road, offering easy access to all major 
                  attractions while providing a peaceful retreat from the bustling town center. Our 
                  guests enjoy the perfect balance of accessibility and tranquility.
                </p>
                
                <div className="mt-6">
                  <h3 className="text-xl mb-3 text-gray-900">Nearby Attractions</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1.5">•</span>
                      <span><strong>Khajjiar:</strong> 22 km - Mini Switzerland of India</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1.5">•</span>
                      <span><strong>Kalatop Wildlife Sanctuary:</strong> 12 km</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1.5">•</span>
                      <span><strong>St. John's Church:</strong> 2 km</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1.5">•</span>
                      <span><strong>Dainkund Peak:</strong> 10 km - Highest point</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-600 mt-1.5">•</span>
                      <span><strong>Panchpula:</strong> 3 km - Scenic picnic spot</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Experience the Alps Hotel Difference</h2>
          <p className="text-xl mb-8 text-emerald-100">
            Join thousands of satisfied guests who have made us their mountain home
          </p>
        </div>
      </section>
    </div>
  );
}
