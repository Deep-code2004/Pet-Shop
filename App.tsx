
import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
/* Add missing MessageCircle icon import from lucide-react */
import { 
  Heart, Truck, ShoppingBag, Award, Star, 
  MapPin, Phone, ExternalLink, ArrowRight,
  Info, Sparkles, MessageCircle
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, FEATURED_PETS, REVIEWS } from './constants';
import { getPetCareTip } from './services/geminiService';

const App: React.FC = () => {
  const [careTip, setCareTip] = useState<string>("Loading healthy tip for you...");
  const [selectedPetType, setSelectedPetType] = useState<string>("Puppy");

  useEffect(() => {
    fetchCareTip();
  }, [selectedPetType]);

  const fetchCareTip = async () => {
    const tip = await getPetCareTip(selectedPetType);
    setCareTip(tip);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-100/50 rounded-l-[100px] -z-10 hidden md:block" />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-bold text-sm tracking-wide">
              <Sparkles size={16} /> 24/7 PET CARE IN MANINAGAR
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-orange-950 leading-tight">
              A Home Away from <br />
              <span className="text-orange-600">Home for Pets.</span>
            </h1>
            <p className="text-lg text-gray-700 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Maninagar Pet Shop is a women-owned sanctuary for pet lovers. We offer top-quality breeds, premium supplies, and 24/7 dedicated service to ensure your furry friends are happy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 shadow-xl shadow-orange-200 transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} /> Call Us Now
              </a>
              <a 
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                className="bg-white text-orange-900 border-2 border-orange-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-orange-50 transition-all flex items-center justify-center gap-2"
              >
                <MapPin size={20} /> Get Directions
              </a>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "#f97316" : "none"} className={i < 4 ? "text-orange-500" : "text-gray-300"} />
                ))}
              </div>
              <span className="text-orange-950 font-bold">{BUSINESS_INFO.rating}/5</span>
              <span className="text-gray-500">({BUSINESS_INFO.reviewsCount} Trusted Reviews)</span>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=1200" 
                alt="Happy Pets" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating Badges */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Truck size={24} />
                </div>
                <div>
                  <p className="font-bold text-orange-950">Home Delivery</p>
                  <p className="text-xs text-gray-500">Across Ahmedabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover mt-8" alt="Dog care" />
              <img src="https://images.unsplash.com/photo-1591768793355-74d7c869c1b7?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover" alt="Cat care" />
            </div>
            <div className="flex-1 space-y-6">
              <div className="inline-block bg-pink-100 text-pink-700 px-4 py-1 rounded-full font-bold text-xs">WOMEN-OWNED BUSINESS</div>
              <h2 className="text-4xl font-bold text-orange-950">Compassionate Care from True Pet Lovers</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                At Maninagar Pet Shop, we believe every pet deserves a loving home and the best care. Being a women-owned establishment in Ahmedabad, we bring a nurturing touch to everything we do—from choosing the healthiest puppies to providing premium nutritional advice.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="flex items-start gap-3">
                  <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Info size={20} /></div>
                  <div>
                    <h4 className="font-bold text-orange-950">24/7 Availability</h4>
                    <p className="text-sm text-gray-500">We are always here for your pet emergencies.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Award size={20} /></div>
                  <div>
                    <h4 className="font-bold text-orange-950">Trusted Breeds</h4>
                    <p className="text-sm text-gray-500">Only the healthiest, certified puppies and kittens.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-orange-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-orange-950">Everything Your Pet Needs</h2>
            <p className="text-gray-600">From the moment you bring them home, we provide end-to-end support for your furry companions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-[40px] shadow-sm hover:shadow-xl transition-all group border border-orange-100">
                <div className="bg-orange-50 w-16 h-16 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  {service.icon === 'Heart' && <Heart size={32} />}
                  {service.icon === 'ShoppingBag' && <ShoppingBag size={32} />}
                  {service.icon === 'Truck' && <Truck size={32} />}
                  {service.icon === 'Award' && <Award size={32} />}
                </div>
                <h3 className="text-xl font-bold text-orange-950 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl space-y-4">
              <h2 className="text-4xl font-bold text-orange-950">Meet Our Featured Pets</h2>
              <p className="text-gray-600 text-lg">Looking for a new family member? See who's waiting for a home right now at our Maninagar store.</p>
            </div>
            <button className="flex items-center gap-2 text-orange-600 font-bold hover:gap-4 transition-all group">
              View All Pets <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {FEATURED_PETS.map((pet) => (
              <div key={pet.id} className="bg-white rounded-[40px] overflow-hidden shadow-lg border border-gray-100 group">
                <div className="h-72 overflow-hidden relative">
                  <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-600 shadow-sm">
                    {pet.gender} • {pet.age}
                  </div>
                  {pet.name.includes('Live') && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
                      Live at Store
                    </div>
                  )}
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold text-orange-950">{pet.name}</h3>
                    <span className="text-orange-600 font-medium text-sm">{pet.breed}</span>
                  </div>
                  <p className="text-gray-600 line-clamp-2">{pet.description}</p>
                  <a 
                    href={`https://wa.me/919316306632?text=Hi, I am interested in the ${pet.name}`}
                    className="w-full bg-orange-50 text-orange-700 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-600 hover:text-white transition-all"
                  >
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Care Tips Feature */}
      <section className="py-20 bg-orange-900 text-white overflow-hidden relative">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-orange-800 rounded-full blur-3xl opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 bg-orange-700 px-4 py-2 rounded-xl text-sm font-bold tracking-widest uppercase">
                Powered by Gemini AI
              </div>
              <h2 className="text-4xl font-bold">Get Instant Pet Care Advice</h2>
              <p className="text-orange-200">Select a pet type to receive an AI-generated health & happiness tip from our experts.</p>
              
              <div className="flex flex-wrap gap-3">
                {['Puppy', 'Cat', 'Shih Tzu', 'Golden Retriever', 'Parrot'].map(type => (
                  <button 
                    key={type}
                    onClick={() => setSelectedPetType(type)}
                    className={`px-6 py-2 rounded-full font-bold transition-all border-2 ${selectedPetType === type ? 'bg-white text-orange-900 border-white' : 'bg-transparent text-white border-orange-700 hover:border-white'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="bg-orange-800/50 backdrop-blur-xl p-8 rounded-3xl border border-orange-700 shadow-2xl min-h-[150px] flex items-center justify-center text-center">
                <div className="space-y-4">
                  <p className="text-2xl font-medium italic text-orange-100">"{careTip}"</p>
                  <button 
                    onClick={fetchCareTip}
                    className="text-orange-400 font-bold text-sm underline underline-offset-4 hover:text-orange-300"
                  >
                    Refresh Tip
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-orange-950">Loved by Pets & Owners</h2>
            <div className="flex items-center justify-center gap-2 text-orange-500 font-bold">
              <Star fill="currentColor" />
              <span>4.3 Rating on Google</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-orange-50 p-10 rounded-[40px] relative">
                <div className="absolute -top-4 -left-4 bg-white p-3 rounded-full shadow-md text-orange-500">
                  <Star fill="currentColor" size={20} />
                </div>
                <div className="flex gap-1 mb-6 text-orange-400">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed italic">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center font-bold text-orange-700">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-orange-950">{review.author}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-orange-50/30">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-[60px] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20 space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-orange-950">Visit Our Store</h2>
                <p className="text-gray-600">We're located in the heart of Maninagar. Come visit us any time—we are open 24 hours!</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600"><MapPin size={28} /></div>
                  <div>
                    <h4 className="font-bold text-orange-950 mb-1">Our Address</h4>
                    <p className="text-gray-600 leading-relaxed">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="bg-orange-100 p-4 rounded-2xl text-orange-600"><Phone size={28} /></div>
                  <div>
                    <h4 className="font-bold text-orange-950 mb-1">Call Us</h4>
                    <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-orange-600 font-bold text-xl hover:text-orange-700">{BUSINESS_INFO.phone}</a>
                    <p className="text-sm text-gray-500 mt-1">Available for delivery & pickup enquiries</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <a 
                  href={BUSINESS_INFO.googleMapsUrl} 
                  target="_blank"
                  className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-200"
                >
                  <ExternalLink size={20} /> Open in Google Maps
                </a>
                <a 
                  href="https://wa.me/919316306632"
                  target="_blank"
                  className="bg-white border-2 border-orange-100 text-orange-900 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-50 transition-all"
                >
                  <MessageCircle size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
            
            <div className="lg:w-1/2 h-[400px] lg:h-auto min-h-[500px] relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.636906497258!2d72.60026927510202!3d22.992688717524024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85698b64e525%3A0xb44c9b9000a6f8b5!2sManinagar%20Pet%20Shop!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default App;
