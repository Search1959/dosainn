'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Star, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  ExternalLink,
  UtensilsCrossed,
  Leaf,
  Camera,
  Quote
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface Review {
  id: number;
  name: string;
  text: string;
  stars: number;
  source: string;
}

// --- Data ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Sweet Corn Cheese Dosa",
    price: 120,
    description: "Our most-loved creation — crispy golden dosa loaded with sweet corn, melted cheese, and secret spices.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerWtd2eXdvvmSdWcVaagEMt23_tocuPpDODuCCeuHFA2sdWRh7ziGHOtEXc2FiWUYBMc0IlDES9gdCY8njQAyGNLeOccS6W4Y2eLiHh0QHSp1LqKviqpouXCnN1aNied9WEsbNSGO9AZHDY=s680-w680-h510-rw"
  },
  {
    id: 2,
    name: "Sweet Corn Cheese Masala Dosa",
    price: 140,
    description: "The fan favourite — our classic masala dosa elevated with sweet corn and cheese filling. One must-try at Dosa.Inn.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoSP8fABXaO89wwOW9BF__6M2mrFjqTldFDQ39dDSTeGU0v2GkFBUHyAmUEVl_T2a9xtfsq7aksldAfx-ptTmWp1zFUGQ11zOk0y5yvMhfGVsCvuLIGiAklOxmtMZqPJurqKFnJOtBKBHfY=s680-w680-h510-rw"
  },
  {
    id: 3,
    name: "Classic Masala Dosa",
    price: 80,
    description: "The timeless original — crispy rice and lentil crepe with spiced potato filling, served with coconut chutney and sambar.",
    image: "https://lh3.googleusercontent.com/p/AF1QipOpE7qUg8-cfHp5a6tqgHoDr73NA_NZ7Bor4d0a=s680-w680-h510-rw"
  },
  {
    id: 4,
    name: "Plain Dosa",
    price: 50,
    description: "Perfectly thin, crispy, and golden. The purist's choice — simple, authentic, and made with the finest fermented batter.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep_5zuGOmxeQCzNXHtoV8ydhr2MXl6bNn-371RAQWKmkcSXAAUTxb6zcXVVKXCOrUDPwMEO4AGkMeFDIpZZB_4CZcAgKN-QEjXoafsQAv42h9rOm21KrD1SgCh9Q744Ycj9ORxdQkcDwlO7=s680-w680-h510-rw"
  },
  {
    id: 5,
    name: "Rava Dosa",
    price: 90,
    description: "Lacy, crispy, instant dosa made from semolina — light and delightfully crunchy with every bite. Served with chutneys.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer4JA52-fTJLEh6wqVrgq0Sq8HkKmbbDfQiKiLifbp88_Hyg2fkx0AtPuXhn5oSj0GVtXv3o28_BsxwZtTE-d3mSEGrFBDL8m9BXTyxmY=s680-w680-h510-rw"
  },
  {
    id: 6,
    name: "Onion Rava Dosa",
    price: 100,
    description: "Crispy semolina dosa loaded with fresh onions, green chillies, and curry leaves — a satisfying crunch in every bite.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep_aRwJel05mihDH2X20A4Pvh3Yu0YZcDYKGUk2fzMnUMWUDB94LaFdz8J6Nk42nPekYeVN1XWhWhLD9AdZ95iQT8YuF92YTcMa_NvQGFkRzBxhJblFdleiuuG4t2Oeo7pecrrJgjlu15mY=s680-w680-h510-rw"
  },
  {
    id: 7,
    name: "Paneer Dosa",
    price: 130,
    description: "Generous filling of fresh paneer bhurji tucked inside a golden crispy dosa — rich, satisfying, and utterly delicious.",
    image: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepO9SyFT29iuqhTOFY97BMRNOZkOJGcMAiz2fvoJ6qT4GtLmT_eXZuhWSipLZL5gO3rkJLW7URmxzxcKWIRFfrmGAsLJMEyEXiwa7ShthxqGvv-GYLk2i4a9AUSJoZEvpoICzgmLMVtFvJ=s680-w680-h510-rw"
  },
  {
    id: 8,
    name: "Filter Coffee",
    price: 30,
    description: "Authentic South Indian filter coffee — strong, dark decoction blended with frothy milk. The perfect dosa companion.",
    image: "https://lh3.googleusercontent.com/proxy/-L6XKCdClpBrxpKI4M5796poHwtyTORffeb2Pmw2f189_9RL2s-kWmBUy7pLxvcQZHeQZ2955upqyOjTWAkD7NcQ2uoubD0pXBJGVxYu-CAF9MlSqtNJMnbj0gxv-KW83Fx2tzlzI4b-HPQ0ulTRooQ7mbS0ew=s680-w680-h510-rw"
  }
];

const GALLERY_IMAGES = [
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwerWtd2eXdvvmSdWcVaagEMt23_tocuPpDODuCCeuHFA2sdWRh7ziGHOtEXc2FiWUYBMc0IlDES9gdCY8njQAyGNLeOccS6W4Y2eLiHh0QHSp1LqKviqpouXCnN1aNied9WEsbNSGO9AZHDY=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAweoSP8fABXaO89wwOW9BF__6M2mrFjqTldFDQ39dDSTeGU0v2GkFBUHyAmUEVl_T2a9xtfsq7aksldAfx-ptTmWp1zFUGQ11zOk0y5yvMhfGVsCvuLIGiAklOxmtMZqPJurqKFnJOtBKBHfY=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/p/AF1QipOpE7qUg8-cfHp5a6tqgHoDr73NA_NZ7Bor4d0a=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/proxy/-L6XKCdClpBrxpKI4M5796poHwtyTORffeb2Pmw2f189_9RL2s-kWmBUy7pLxvcQZHeQZ2955upqyOjTWAkD7NcQ2uoubD0pXBJGVxYu-CAF9MlSqtNJMnbj0gxv-KW83Fx2tzlzI4b-HPQ0ulTRooQ7mbS0ew=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep_5zuGOmxeQCzNXHtoV8ydhr2MXl6bNn-371RAQWKmkcSXAAUTxb6zcXVVKXCOrUDPwMEO4AGkMeFDIpZZB_4CZcAgKN-QEjXoafsQAv42h9rOm21KrD1SgCh9Q744Ycj9ORxdQkcDwlO7=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer4JA52-fTJLEh6wqVrgq0Sq8HkKmbbDfQiKiLifbp88_Hyg2fkx0AtPuXhn5oSj0GVtXv3o28_BsxwZtTE-d3mSEGrFBDL8m9BXTyxmY=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwep_aRwJel05mihDH2X20A4Pvh3Yu0YZcDYKGUk2fzMnUMWUDB94LaFdz8J6Nk42nPekYeVN1XWhWhLD9AdZ95iQT8YuF92YTcMa_NvQGFkRzBxhJblFdleiuuG4t2Oeo7pecrrJgjlu15mY=s680-w680-h510-rw",
  "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepO9SyFT29iuqhTOFY97BMRNOZkOJGcMAiz2fvoJ6qT4GtLmT_eXZuhWSipLZL5gO3rkJLW7URmxzxcKWIRFfrmGAsLJMEyEXiwa7ShthxqGvv-GYLk2i4a9AUSJoZEvpoICzgmLMVtFvJ=s680-w680-h510-rw"
];

const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Happy Customer",
    text: "The sweet corn cheese dosa was good...along with good service and ambience",
    stars: 5,
    source: "Google Review"
  },
  {
    id: 2,
    name: "Satisfied Guest",
    text: "Good experience & behaviour. And food quality too good 👍🏻😊",
    stars: 5,
    source: "Google Review"
  },
  {
    id: 3,
    name: "Regular Visitor",
    text: "One must try this place. Btw I ordered sweet corn cheese masala dosa :-)",
    stars: 5,
    source: "Google Review"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-accent shadow-md py-2 border-b-2 border-primary' : 'bg-accent/90 py-4 border-b-2 border-primary'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-display font-bold">
            <span className="text-dark">Dosa</span>
            <span className="text-secondary">.Inn</span>
          </span>
          <span className="text-2xl animate-float">🫓</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-heading font-semibold text-text-dark hover:text-secondary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="btn-gradient px-6 py-2 rounded-full font-heading font-bold">
            Order Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-dark" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-accent border-t border-primary/20 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="font-heading font-semibold text-text-dark hover:text-secondary"
                >
                  {link.name}
                </a>
              ))}
              <button className="btn-gradient w-full py-3 rounded-full font-heading font-bold">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-24 pb-12 flex items-center overflow-hidden bg-kolam">
      <div className="absolute inset-0 bg-linear-to-br from-surface via-accent to-[#FEF0D0] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-green-accent/10 text-green-accent px-4 py-1 rounded-full text-sm font-bold border border-green-accent/20">
            🌿 100% Pure Vegetarian
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-dark leading-tight relative">
            Where Every Dosa <br />
            <span className="relative">
              Tells a Story
              <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/30 -z-10" />
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-text-muted">
            Kolkata&apos;s Most Loved South Indian Experience
          </h2>
          
          <p className="text-lg text-text-muted max-w-lg">
            Crispy dosas, flavourful chutneys, and the warmth of South India — right in the heart of Manicktala, Kolkata. Priced for everyone from ₹1 to ₹200.
          </p>
          
          <div className="flex items-center gap-2 py-2">
            <div className="flex text-star-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" className="animate-star-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
            </div>
            <span className="font-bold text-dark">4.9/5</span>
            <span className="text-text-muted">· 129 Google Reviews</span>
          </div>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="btn-gradient px-8 py-4 rounded-full font-heading font-bold text-lg shadow-xl">
              View Our Menu
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all px-8 py-4 rounded-full font-heading font-bold text-lg">
              Call: 091474 20026
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[400px] md:h-[500px]"
        >
          {/* Image Collage */}
          <div className="absolute top-10 left-0 w-3/4 aspect-square rotate-[-3deg] z-10 shadow-2xl rounded-[20px] border-4 border-primary overflow-hidden">
            <Image 
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwerWtd2eXdvvmSdWcVaagEMt23_tocuPpDODuCCeuHFA2sdWRh7ziGHOtEXc2FiWUYBMc0IlDES9gdCY8njQAyGNLeOccS6W4Y2eLiHh0QHSp1LqKviqpouXCnN1aNied9WEsbNSGO9AZHDY=s680-w680-h510-rw"
              alt="Dosa 1"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 animate-steam">
              <div className="w-2 h-2 bg-white/40 rounded-full blur-xs mb-1" />
              <div className="w-3 h-3 bg-white/30 rounded-full blur-xs mb-1" />
            </div>
          </div>
          
          <div className="absolute bottom-10 right-0 w-3/4 aspect-square rotate-[2deg] z-0 shadow-2xl rounded-[20px] border-4 border-primary overflow-hidden">
            <Image 
              src="https://lh3.googleusercontent.com/gps-cs-s/AHVAweoSP8fABXaO89wwOW9BF__6M2mrFjqTldFDQ39dDSTeGU0v2GkFBUHyAmUEVl_T2a9xtfsq7aksldAfx-ptTmWp1zFUGQ11zOk0y5yvMhfGVsCvuLIGiAklOxmtMZqPJurqKFnJOtBKBHfY=s680-w680-h510-rw"
              alt="Dosa 2"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Decorative floating emoji */}
          <div className="absolute -top-4 -right-4 text-6xl animate-float">🫓</div>
        </motion.div>
      </div>
      
      {/* Stats Strip */}
      <div className="absolute bottom-0 left-0 w-full bg-dark/5 backdrop-blur-md py-4 border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-dark font-heading font-bold text-sm md:text-base">
          <div className="flex items-center gap-2">⭐ 4.9 Rating</div>
          <div className="flex items-center gap-2">🍽 129+ Happy Customers</div>
          <div className="flex items-center gap-2">💚 100% Vegetarian</div>
          <div className="flex items-center gap-2">₹ Starting from ₹1</div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-24 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold tracking-widest">
            🍽 OUR SIGNATURE DISHES
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark">
            Crispy, Golden, Unforgettable
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Handcrafted dosas and South Indian delicacies that keep Kolkata coming back
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ translateY: -10 }}
              className="bg-card rounded-2xl overflow-hidden border border-primary/10 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-52 w-full">
                <Image 
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-white/90 p-1.5 rounded-full shadow-md">
                  <div className="w-3 h-3 bg-green-accent rounded-full" />
                </div>
              </div>
              
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-xl font-heading font-bold text-dark leading-tight">
                    {item.name}
                  </h3>
                  <span className="font-mono text-secondary font-bold text-lg whitespace-nowrap">
                    ₹{item.price}
                  </span>
                </div>
                <p className="text-text-muted text-sm line-clamp-2">
                  {item.description}
                </p>
                <button className="w-full py-2 border-2 border-primary/30 text-primary font-heading font-bold rounded-lg hover:bg-primary hover:text-white transition-colors">
                  Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold tracking-widest">
            📸 OUR GALLERY
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark">
            Every Dish, a Masterpiece
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square rounded-xl overflow-hidden border-2 border-primary/20 cursor-pointer group"
              onClick={() => setSelectedImg(img)}
            >
              <Image 
                src={img}
                alt={`Gallery ${idx + 1}`}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="text-white" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-primary transition-colors">
              <X size={40} />
            </button>
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative max-w-4xl w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-primary"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={selectedImg}
                alt="Selected"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-24 bg-accent/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold tracking-widest">
            ⭐ WHAT OUR GUESTS SAY
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark">
            129 Reasons to Visit
          </h2>
          <p className="text-text-muted">Join thousands of happy diners at Dosa.Inn, Kolkata</p>
        </div>

        <div className="flex flex-col items-center mb-16">
          <div className="text-6xl font-display font-bold text-star-gold mb-2">4.9 / 5</div>
          <div className="flex text-star-gold mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={32} fill="currentColor" />)}
          </div>
          <div className="text-text-muted font-heading font-semibold">Based on 129 Google Reviews</div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-card p-8 rounded-2xl border-l-4 border-primary shadow-lg relative">
              <Quote className="absolute top-4 right-4 text-primary/10" size={60} />
              <div className="flex text-star-gold mb-4">
                {[...Array(review.stars)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-text-dark italic mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              <div>
                <div className="font-heading font-bold text-dark">{review.name}</div>
                <div className="text-text-muted text-sm">{review.source}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark leading-tight">
            A Taste of South India in the <br />
            <span className="text-secondary">Heart of Kolkata</span>
          </h2>
          
          <div className="space-y-4 text-lg text-text-muted leading-relaxed">
            <p>
              Dosa.Inn was born from a passion for authentic South Indian flavours. Nestled in the bustling Manicktala neighbourhood, we bring the soul of South Indian street food culture to Kolkata — one crispy dosa at a time.
            </p>
            <p>
              Our menu is crafted with fresh ingredients, traditional recipes, and a modern twist. Every dish is 100% vegetarian, made with love, and priced so that everyone can enjoy the authentic dosa experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="flex items-center gap-3 font-heading font-bold text-dark">
              <div className="w-10 h-10 bg-green-accent/10 rounded-full flex items-center justify-center text-green-accent">
                <Leaf size={20} />
              </div>
              100% Vegetarian
            </div>
            <div className="flex items-center gap-3 font-heading font-bold text-dark">
              <div className="w-10 h-10 bg-star-gold/10 rounded-full flex items-center justify-center text-star-gold">
                <Star size={20} fill="currentColor" />
              </div>
              4.9 Google Rating
            </div>
            <div className="flex items-center gap-3 font-heading font-bold text-dark">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <UtensilsCrossed size={20} />
              </div>
              Budget Friendly
            </div>
            <div className="flex items-center gap-3 font-heading font-bold text-dark">
              <div className="w-10 h-10 bg-dark/10 rounded-full flex items-center justify-center text-dark">
                <Clock size={20} />
              </div>
              Open Till 10 PM
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-card p-4 rounded-3xl shadow-2xl border-2 border-primary/20 overflow-hidden h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.896323671754!2d88.3683516!3d22.5829916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02770020617655%3A0x643171343719000a!2sDosa.Inn!5e0!3m2!1sen!2sin!4v1711800000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            />
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-dark flex items-center gap-2">
                <MapPin className="text-secondary" size={20} /> Address
              </h4>
              <p className="text-text-muted text-sm">
                Vivekananda House, 197, Bidhan Sarani Rd, Manicktala, Azad Hind Bag, Kolkata, 700006
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-heading font-bold text-dark flex items-center gap-2">
                <Phone className="text-secondary" size={20} /> Contact
              </h4>
              <p className="text-text-muted text-sm">
                091474 20026
              </p>
              <button className="text-secondary font-bold text-sm flex items-center gap-1 hover:underline">
                Get Directions <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark text-accent pt-20 pb-10 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="bg-linear-to-r from-secondary to-primary rounded-3xl p-8 md:p-12 text-center mb-20 shadow-2xl transform -translate-y-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Craving a Crispy Dosa Right Now?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Call us, visit us, or just show up — we&apos;re open daily till 10 PM and we&apos;d love to see you!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:09147420026" className="bg-white text-secondary px-8 py-4 rounded-full font-heading font-bold flex items-center gap-2 hover:bg-accent transition-colors">
              <Phone size={20} /> Call 091474 20026
            </a>
            <button className="bg-dark text-white px-8 py-4 rounded-full font-heading font-bold flex items-center gap-2 hover:bg-black transition-colors">
              <MapPin size={20} /> Get Directions
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-display font-bold">
                <span className="text-white">Dosa</span>
                <span className="text-primary">.Inn</span>
              </span>
              <span className="text-3xl">🫓</span>
            </div>
            <p className="text-accent/70 italic">
              &quot;Where Every Dosa Tells a Story&quot;
            </p>
            <p className="text-accent/50 text-sm">
              © 2025 Dosa.Inn, Manicktala, Kolkata. <br />
              All rights reserved.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-heading font-bold text-primary">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Menu', 'Gallery', 'Reviews', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-accent/70 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="text-green-accent">●</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xl font-heading font-bold text-primary">Visit Us</h4>
            <div className="space-y-4 text-accent/70">
              <p className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                Vivekananda House, 197, Bidhan Sarani Rd, Manicktala, Kolkata
              </p>
              <p className="flex items-center gap-3">
                <Clock className="text-primary shrink-0" size={20} />
                Open Daily: 8:00 AM - 10:00 PM
              </p>
              <p className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                091474 20026
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-accent/10 pt-8 text-center text-accent/40 text-sm">
          ⭐ 4.9 Rating on Google · 129 Reviews · 100% Vegetarian · Kolkata
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/910914742026" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-40" />
        <div className="relative bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center">
          <MessageCircle size={32} fill="currentColor" />
          <div className="absolute right-full mr-4 bg-dark text-white px-3 py-1 rounded-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
            Chat with us on WhatsApp
          </div>
        </div>
      </a>
    </footer>
  );
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Dosa.Inn",
    "cuisine": ["South Indian", "Vegetarian"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Vivekananda House, 197, Bidhan Sarani Rd, Manicktala",
      "addressLocality": "Kolkata",
      "addressRegion": "West Bengal",
      "postalCode": "700006"
    },
    "telephone": "+910914742026",
    "openingHours": "Mo-Su 08:00-22:00",
    "priceRange": "₹1-₹200",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "129"
    }
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero />
      <MenuSection />
      <GallerySection />
      <ReviewsSection />
      <AboutSection />
      <Footer />
    </main>
  );
}
