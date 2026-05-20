import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Laptop, 
  Cpu, 
  Printer, 
  ShieldCheck, 
  Smartphone, 
  Search, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock,
  ExternalLink,
  ChevronRight,
  Monitor,
  HardDrive,
  Camera
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Vel Tech Computers" className="h-10 md:h-12 w-auto" />
            <div className="hidden sm:block h-8 w-[1px] bg-white/20 mx-2" />
            <div className="hidden sm:flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neon-blue font-bold">Proprietor</span>
              <span className="text-sm font-bold tracking-tight text-white/90">R. Balasubramanian <span className="text-[10px] opacity-60">M.Tech</span></span>
            </div>
          </div>
          {/* Mobile Owner Name */}
          <div className="sm:hidden mt-1">
             <span className="text-[9px] font-bold tracking-tight text-white/70">R. Balasubramanian M.Tech</span>
          </div>
        </div>
        <div className="hidden lg:flex gap-8 items-center text-sm font-medium uppercase tracking-widest">
          <a href="#hero" className="hover:text-neon-blue transition-colors">Home</a>
          <a href="#catalog" className="hover:text-neon-blue transition-colors">Showroom</a>
          <a href="#services" className="hover:text-neon-blue transition-colors">Services</a>
          <a href="#contact" className="hover:text-neon-blue transition-colors">Contact</a>
        </div>
        <a 
          href="https://wa.me/919944739494" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-neon-blue/10 border border-neon-blue text-neon-blue px-5 py-2 rounded-full text-xs font-bold uppercase hover:bg-neon-blue hover:text-black transition-all duration-300 shadow-[0_0_10px_rgba(0,243,255,0.2)]"
        >
          Book Service
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030014] via-transparent to-[#030014]" />
      
      {/* Floating Icon Background */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0],
          opacity: [0.03, 0.08, 0.03]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
      >
        <img src="/icon.png" alt="" className="w-full h-full object-contain grayscale invert opacity-50" />
      </motion.div>

      {/* Floating Particles/Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" 
      />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase border border-neon-blue/30 bg-neon-blue/5 text-neon-blue rounded-full">
            Premium Tech Solutions & Service
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            NEXT-GEN <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple animate-gradient">
              COMPUTING
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-zinc-400 text-lg md:text-xl mb-10 font-light leading-relaxed">
            Experience the future of hardware with Vel Tech Computers. From high-performance laptops to expert chip-level repairs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#catalog"
              className="bg-neon-blue text-black px-8 py-4 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
            >
              Browse Catalog <ChevronRight size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#services"
              className="bg-white/5 border border-white/10 hover:border-white/20 px-8 py-4 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-2 backdrop-blur-sm transition-colors"
            >
              Repair Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-blue to-transparent" />
      </motion.div>
    </section>
  );
};

const BrandSlider = () => {
  const brands = ["Apple", "ASUS", "HP", "Dell", "Lenovo", "Acer", "MSI", "Samsung"];
  
  return (
    <div className="py-12 border-y border-white/5 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <p className="text-center text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-8 font-bold">Authorized Partners & Premium Brands</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand) => (
            <span key={brand} className="text-2xl font-black tracking-tighter text-white hover:text-neon-blue cursor-default transition-colors">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onClick }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const onMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setRotate({ x: rotateX, y: rotateY });
  };

  const onMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={() => onClick(product)}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative bg-zinc-900/50 border border-white/5 rounded-3xl p-6 hover:border-neon-blue/30 transition-colors cursor-pointer preserve-3d"
    >
      <div className="aspect-square mb-6 rounded-2xl bg-black flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <product.icon className="w-20 h-20 text-zinc-700 group-hover:text-neon-blue transition-colors duration-500" />
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-bold group-hover:text-neon-blue transition-colors">{product.name}</h3>
        <p className="text-sm text-zinc-500">{product.category}</p>
        <div className="pt-4 flex justify-between items-center">
          <span className="text-xs font-bold text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
            VIEW SPECS <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Modal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-zinc-900 border border-white/10 rounded-[40px] max-w-4xl w-full overflow-hidden flex flex-col md:flex-row"
          onClick={e => e.stopPropagation()}
        >
          <div className="md:w-1/2 p-12 bg-black flex items-center justify-center relative">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <product.icon className="w-48 h-48 text-neon-blue drop-shadow-[0_0_30px_rgba(0,243,255,0.3)]" />
          </div>
          <div className="md:w-1/2 p-12 space-y-6">
            <div>
              <span className="text-neon-blue text-xs font-black uppercase tracking-widest">{product.category}</span>
              <h2 className="text-4xl font-black mt-2 tracking-tight">{product.name}</h2>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Premium grade {product.name.toLowerCase()} available at Vel Tech Computers. All our products come with official manufacturer warranty and expert support.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm font-bold">
                <div className="w-8 h-8 rounded-lg bg-neon-blue/10 flex items-center justify-center text-neon-blue">✓</div>
                Official Warranty Included
              </div>
              <div className="flex items-center gap-4 text-sm font-bold">
                <div className="w-8 h-8 rounded-lg bg-neon-blue/10 flex items-center justify-center text-neon-blue">✓</div>
                Installation Support
              </div>
            </div>
            <div className="pt-6 flex flex-col sm:flex-row gap-4">
              <a 
                href={`https://wa.me/919944739494?text=I'm interested in ${product.name}`}
                target="_blank"
                className="flex-1 bg-neon-blue text-black text-center py-4 rounded-2xl font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all"
              >
                Inquire via WhatsApp
              </a>
              <button 
                onClick={onClose}
                className="flex-1 border border-white/10 hover:bg-white/5 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const SectionWrapper = ({ children, id, className }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.section>
);

const Catalog = () => {
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const products = [
    { name: "MacBook Pro M3", category: "Laptop", icon: Laptop },
    { name: "ASUS ROG Strix", category: "Gaming Laptop", icon: Laptop },
    { name: "Dell XPS 15", category: "Ultrabook", icon: Laptop },
    { name: "HP LaserJet Pro", category: "Printer", icon: Printer },
    { name: "RTX 4090 GPU", category: "Hardware", icon: Cpu },
    { name: "Samsung 990 Pro SSD", category: "Storage", icon: HardDrive },
    { name: "Hikvision 4K CCTV", category: "Security", icon: Camera },
    { name: "LG UltraGear 27\"", category: "Monitor", icon: Monitor },
  ];

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SectionWrapper id="catalog" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase">Digital <span className="text-neon-blue">Showroom</span></h2>
            <p className="text-zinc-500 max-w-md">Explore our premium selection of hardware and peripherals. Fast delivery and official warranty guaranteed.</p>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-neon-blue transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-zinc-900 border border-white/10 rounded-xl py-4 pl-12 pr-6 w-full md:w-80 focus:outline-none focus:border-neon-blue transition-all"
            />
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.name} product={product} onClick={setSelectedProduct} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </SectionWrapper>
  );
};

const Services = () => {
  const services = [
    {
      title: "Chip-Level Repair",
      desc: "Advanced motherboard and chip-level servicing for all laptop brands.",
      icon: Cpu,
      color: "text-neon-blue",
      bg: "bg-neon-blue/10"
    },
    {
      title: "Screen Replacement",
      desc: "High-quality display replacement for laptops and monitors with warranty.",
      icon: Laptop,
      color: "text-neon-purple",
      bg: "bg-neon-purple/10"
    },
    {
      title: "OS & Software",
      desc: "Windows, Linux installation and performance optimization services.",
      icon: ShieldCheck,
      color: "text-neon-pink",
      bg: "bg-neon-pink/10"
    },
    {
      title: "CCTV Installation",
      desc: "Professional security camera setup and maintenance for home & office.",
      icon: Camera,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10"
    }
  ];

  return (
    <SectionWrapper id="services" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter uppercase">Professional <span className="text-neon-blue">Services</span></h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">Our certified technicians ensure your tech stays in peak condition with 24-hour turnaround for most repairs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={service.title}
              className="p-8 rounded-3xl bg-zinc-900 border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300", service.bg)}>
                <service.icon className={cn("w-7 h-7", service.color)} />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">{service.desc}</p>
              <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:text-neon-blue transition-colors">
                Book Service <ChevronRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const Contact = () => {
  return (
    <SectionWrapper id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[150px] -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-2 tracking-tighter uppercase">Get in <span className="text-neon-blue">Touch</span></h2>
            <p className="text-neon-blue text-xs font-bold uppercase tracking-[0.3em] mb-8">Proprietor: R. Balasubramanian M.Tech</p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-neon-blue" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Our Location</h4>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    NO-22, FIRST FLOOR, JAYAKRISHNA COMPLEX,<br />
                    TRICHY MAIN ROAD NEAR MUTHALAGU FINANCE,<br />
                    Viluppuram, Tamil Nadu 605602
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-neon-blue" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Contact Numbers</h4>
                  <p className="text-zinc-500 text-sm">04146-250322</p>
                  <p className="text-zinc-500 text-sm">099447 39494 / 86868 94948</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-neon-blue" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Business Hours</h4>
                  <p className="text-zinc-500 text-sm">Mon - Sat: 10:00 AM - 09:00 PM</p>
                  <p className="text-zinc-500 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-3xl bg-gradient-to-br from-neon-blue/10 to-transparent border border-neon-blue/20">
              <h4 className="font-black mb-2 uppercase tracking-tight">Need immediate support?</h4>
              <p className="text-zinc-400 text-sm mb-6">Our WhatsApp support is available for quick queries and service status.</p>
              <a 
                href="https://wa.me/919944739494"
                className="inline-flex items-center gap-2 bg-[#25D366] text-black px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-wider"
              >
                <MessageSquare size={18} /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 border border-white/5 rounded-[40px] p-8 md:p-12"
          >
             <h3 className="text-2xl font-black mb-8 uppercase tracking-tight">Send a Message</h3>
             <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
                  <input type="text" className="w-full bg-black border border-white/10 rounded-xl p-4 focus:outline-none focus:border-neon-blue transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email Address</label>
                  <input type="email" className="w-full bg-black border border-white/10 rounded-xl p-4 focus:outline-none focus:border-neon-blue transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Your Inquiry</label>
                  <textarea className="w-full bg-black border border-white/10 rounded-xl p-4 focus:outline-none focus:border-neon-blue transition-colors min-h-[150px]" placeholder="I'm looking for..."></textarea>
                </div>
                <button className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-neon-blue transition-colors">Send Inquiry</button>
             </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <p className="text-zinc-600 text-sm tracking-widest uppercase font-medium">
          © {new Date().getFullYear()} Vel Tech Computers. Crafted with Excellence.
        </p>
      </div>
    </footer>
  );
};

const WhatsAppWidget = () => {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      href="https://wa.me/919944739494"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)] text-black"
    >
      <MessageSquare fill="black" size={28} />
    </motion.a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <main className="bg-[#030014] text-white selection:bg-neon-blue selection:text-white">
      <Navbar />
      <Hero />
      <BrandSlider />
      <Catalog />
      <Services />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
