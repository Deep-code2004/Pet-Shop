
import React from 'react';
import { Truck, ShoppingBag, Heart, Award, Clock, MapPin, Phone, Instagram, Facebook } from 'lucide-react';
import { Pet, Review, Service } from './types';

export const BUSINESS_INFO = {
  name: "Maninagar Pet Shop",
  address: "Daxini Society, Maninagar, Ahmedabad, Gujarat 380008",
  phone: "093163 06632",
  hours: "Open 24 Hours",
  rating: 4.3,
  reviewsCount: 12,
  services: ["In-store pickup", "Delivery"],
  googleMapsUrl: "https://www.google.com/maps/dir//XJQ7%2BMP+Ahmedabad/@22.9926838,72.5204423,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x395e85698b64e525:0xb44c9b9000a6f8b5!2m2!1d72.6028442!2d22.9927052",
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Pet Sales',
    description: 'Find your perfect companion from our range of healthy, certified breeds.',
    icon: 'Heart'
  },
  {
    id: '2',
    title: 'Premium Supplies',
    description: 'High-quality food, accessories, and grooming products for all your pets.',
    icon: 'ShoppingBag'
  },
  {
    id: '3',
    title: 'Home Delivery',
    description: 'Order your pet supplies from home and get them delivered to your doorstep.',
    icon: 'Truck'
  },
  {
    id: '4',
    title: 'Expert Guidance',
    description: 'Free consultation on pet nutrition, training, and healthcare.',
    icon: 'Award'
  }
];

export const FEATURED_PETS: Pet[] = [
  {
    id: 'p1',
    name: 'Shih Tzu (Live)',
    breed: 'Shih Tzu',
    gender: 'Female',
    age: '2 Months',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
    description: 'Beautiful, active, and healthy female Shih Tzu puppy ready for her forever home.'
  },
  {
    id: 'p2',
    name: 'Golden Retriever',
    breed: 'Golden Retriever',
    gender: 'Male',
    age: '3 Months',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
    description: 'Friendly and well-tempered Golden Retriever puppy. Great with families.'
  },
  {
    id: 'p3',
    name: 'Persian Kitten',
    breed: 'Persian',
    gender: 'Female',
    age: '1.5 Months',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    description: 'Exquisite white Persian kitten with blue eyes and long coat.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Rahul Sharma',
    rating: 5,
    comment: 'Excellent service! Bought a healthy puppy and the staff guided me through every step.',
    date: '2 months ago'
  },
  {
    id: 'r2',
    author: 'Priya Patel',
    rating: 4,
    comment: 'Best puppy shop in Maninagar. They have a great collection of pet accessories too.',
    date: '1 month ago'
  },
  {
    id: 'r3',
    author: 'Amit Shah',
    rating: 5,
    comment: 'Available 24/7, which is a lifesaver for emergency pet food. Highly recommended.',
    date: '3 weeks ago'
  }
];
