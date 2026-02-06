import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, ChevronRight, CheckCircle, ArrowRight, 
  Globe, Shield, Cpu, Code, Database, Users, 
  BarChart, Target, Rocket, Layout, MapPin, Mail, Phone, ExternalLink 
} from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// --- Types ---
interface NavItem {
  label: string;
  path: string;
}

// --- Constants ---
const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Results', path: '/results' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

const INDUSTRIES = [
  { name: 'Finance & Banking', icon: <BarChart className="w-6 h-6" />, desc: 'AI-driven risk management and secure transactions.' },
  { name: 'Healthcare', icon: <CheckCircle className="w-6 h-6" />, desc: 'Cloud-enabled EMR and telemedicine solutions.' },
  { name: 'Manufacturing', icon: <Cpu className="w-6 h-6" />, desc: 'IoT and edge computing for smarter operations.' },
  { name: 'Retail & E-commerce', icon: <Globe className="w-6 h-6" />, desc: 'Data-driven customer engagement and omnichannel systems.' },
  { name: 'IT & Software', icon: <Code className="w-6 h-6" />, desc: 'Cloud migration, agile development, and strategic hiring.' },
];

const SERVICES = [
  { title: 'IT Consulting', desc: 'Optimize operations, cut costs, and accelerate innovation.', icon: <Layout className="w-8 h-8" /> },
  { title: 'Cloud Solutions', desc: 'Secure, scalable cloud ecosystems for global collaboration.', icon: <Globe className="w-8 h-8" /> },
  { title: 'AI & Automation', desc: 'Generative AI and predictive analytics to streamline workflows.', icon: <Cpu className="w-8 h-8" /> },
  { title: 'Cybersecurity', desc: 'Zero-trust frameworks and AI-based threat detection.', icon: <Shield className="w-8 h-8" /> },
  { title: 'Product Engineering', desc: 'Agile development using low-code platforms and digital twins.', icon: <Code className="w-8 h-8" /> },
  { title: 'Recruitment', desc: 'AI-driven sourcing to build high-performing teams.', icon: <Users className="w-8 h-8" /> },
];

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-brand-900 text-white p-2 rounded-lg group-hover:bg-brand-600 transition-colors">
              <Globe className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-brand-900">LatitudeNode</span>
          </Link>

          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-brand-600 ${
                  location.pathname === item.path ? 'text-brand-600' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-brand-900 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-3 py-4 rounded-md text-base font-medium ${
                  location.pathname === item.path
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-brand-900 text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 mb-6">
            <Globe className="w-6 h-6 text-brand-accent" />
            <span className="font-bold text-xl tracking-tight">LatitudeNode</span>
          </div>
          <p className="text-gray-400 max-w-sm mb-6">
            Transforming businesses through digital innovation, AI, and intelligent automation. 
            Building strategy that matters.
          </p>
          <div className="flex space-x-4">
            <div className="p-2 bg-brand-800 rounded-full hover:bg-brand-600 transition cursor-pointer">
              <Mail className="w-4 h-4" />
            </div>
            <div className="p-2 bg-brand-800 rounded-full hover:bg-brand-600 transition cursor-pointer">
              <Phone className="w-4 h-4" />
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4 text-brand-accent">Quick Links</h3>
          <ul className="space-y-3">
            {NAV_ITEMS.slice(0, 4).map(item => (
              <li key={item.path}>
                <Link to={item.path} className="text-gray-400 hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-brand-accent">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>Hyderabad, India</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 flex-shrink-0" />
              <span>info@lattitudenode.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span>+91-XXXXXXXXXX</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm">© {new Date().getFullYear()} LatitudeNode IT Solutions. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-gray-500">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

const SectionTitle: React.FC<{ subtitle: string; title: string; align?: 'left' | 'center' }> = ({ subtitle, title, align = 'center' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-brand-900">{title}</h2>
    <div className={`h-1.5 w-20 bg-brand-accent mt-4 rounded-full ${align === 'center' ? 'mx-auto' : ''}`}></div>
  </div>
);

// --- Pages ---

const HomePage: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-brand-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] opacity-20 bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Technology Meets <span className="text-brand-accent">Transformation</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              We help enterprises modernize systems, enhance workforce capabilities, and deliver measurable outcomes through digital innovation, AI, and intelligent automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="px-8 py-4 bg-brand-600 hover:bg-brand-500 rounded-lg font-semibold flex items-center justify-center transition-all">
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/services" className="px-8 py-4 bg-transparent border border-gray-600 hover:border-brand-accent hover:text-brand-accent rounded-lg font-semibold flex items-center justify-center transition-all">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Target className="w-10 h-10 text-brand-600" />, title: "End-to-End Solutions", desc: "Consulting, product development, and recruitment under one roof." },
              { icon: <Database className="w-10 h-10 text-brand-600" />, title: "Proven Expertise", desc: "Deep knowledge in AI, Cloud, Cybersecurity, and Data Analytics." },
              { icon: <Rocket className="w-10 h-10 text-brand-600" />, title: "Agile Delivery", desc: "A model focused on collaboration, transparency, and rapid value." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-brand-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Preview */}
      <div className="py-20 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle subtitle="Our Mission" title="Creating Strategy That Matters" align="left" />
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our mission is to empower organizations through transformative technology—leveraging AI, cloud, cybersecurity, and analytics to build resilient, efficient, and scalable enterprises.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Innovation that drives sustainable progress.",
                  "Transparent partnerships rooted in trust.",
                  "Continuous learning and diversity-driven growth."
                ].map((point, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-brand-accent" />
                    <span className="text-brand-800 font-medium">{point}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="text-brand-600 font-semibold hover:text-brand-800 flex items-center">
                Read our full story <ChevronRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-brand-accent/10 rounded-full filter blur-3xl"></div>
              <img 
                src="https://picsum.photos/800/600?random=1" 
                alt="Team Strategy" 
                className="relative rounded-2xl shadow-2xl z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AboutPage: React.FC = () => (
  <div className="pt-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionTitle subtitle="About Us" title="Building Technology That Moves Businesses Forward" />
      
      <div className="prose prose-lg mx-auto text-gray-600 text-center max-w-4xl mb-20">
        <p>
          LattitudeNode IT Solutions is a forward-thinking technology partner specializing in IT services, product engineering, and recruitment solutions for organizations of every size.
          Headquartered in Hyderabad, we proudly support clients worldwide, driving excellence and impact in every engagement.
        </p>
      </div>

      {/* Journey */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-10 text-center text-brand-900">Our Journey: Progress in Motion</h3>
        <div className="space-y-12">
          {[
            { 
              title: "Digital Transformation", 
              points: ["Delivered global-scale cloud migration projects, cutting costs by 40%.", "Adopted agile frameworks to accelerate product cycles.", "Introduced AI-powered recruitment platforms."] 
            },
            { 
              title: "Product Development", 
              points: ["Built a unified merchant portal for 8,000+ businesses.", "Developed analytics solutions that doubled client satisfaction.", "Enabled IoT and edge technology for smarter manufacturing."] 
            },
            { 
              title: "Talent & Workforce", 
              points: ["Introduced upskilling programs improving employee retention.", "Adopted flexible, global hiring strategies to bridge skill gaps."] 
            }
          ].map((phase, idx) => (
            <div key={idx} className="relative pl-8 border-l-4 border-brand-200">
              <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-brand-600 ring-4 ring-white"></div>
              <h4 className="text-xl font-bold text-brand-900 mb-4">{phase.title}</h4>
              <ul className="space-y-2">
                {phase.points.map((pt, pIdx) => (
                  <li key={pIdx} className="text-gray-700 flex items-start">
                    <span className="mr-2 text-brand-500">•</span> {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ServicesPage: React.FC = () => (
  <div className="bg-white py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle subtitle="Our Services" title="Transforming Vision into Reality" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, idx) => (
          <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="mb-6 p-4 bg-brand-50 rounded-lg w-fit text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-brand-900">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-24">
        <SectionTitle subtitle="Industries" title="Expertise That Delivers" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <div key={idx} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-white hover:shadow-md transition-all">
              <div className="mx-auto mb-4 p-3 bg-white rounded-full shadow-sm w-fit text-brand-accent">
                {ind.icon}
              </div>
              <h4 className="font-bold text-brand-900 mb-2">{ind.name}</h4>
              <p className="text-xs text-gray-500">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ResultsPage: React.FC = () => {
  const data = [
    { name: 'Prod. Launch', value: 35, full: '35% Faster' },
    { name: 'Cost Savings', value: 40, full: '40% Savings' },
    { name: 'Workload', value: 50, full: '50% Reduced' },
  ];

  const caseStudies = [
    { title: "Cloud Migration for Global Retailer", result: "35% Cost Savings", desc: "Migrated legacy systems to hybrid cloud, enabling omnichannel operations across 20 countries." },
    { title: "AI-Powered Recruitment", result: "40% Less Sourcing Time", desc: "Implemented AI-driven algorithms improving quality hires by 30%." },
    { title: "Digital Twin for Logistics", result: "25% Faster Delivery", desc: "Developed a digital twin solution that improved asset utilization efficiency." }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle subtitle="Results That Speak" title="Delivering Impact" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
             <h3 className="text-xl font-bold mb-6 text-center text-gray-700">Quantifiable Success</h3>
             <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                  <XAxis type="number" domain={[0, 60]} hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{fill: '#475569', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}} 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="value" fill="#2563eb" radius={[0, 4, 4, 0]}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : index === 1 ? '#14b8a6' : '#0f172a'} />
                    ))}
                  </Bar>
                </RechartsBarChart>
              </ResponsiveContainer>
             </div>
             <p className="text-center text-sm text-gray-500 mt-4">Performance Metrics Improvement (%)</p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-brand-900">Project Highlights</h3>
            <div className="space-y-6">
              {[
                { label: "Payment Portal", desc: "Supported 8,000+ businesses, $10M savings" },
                { label: "AI Analytics", desc: "2× satisfaction, 50% automation gain" },
                { label: "Cloud Migration", desc: "40% cost reduction, seamless global access" },
                { label: "Recruitment", desc: "35% faster onboarding, higher retention" }
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                  <div className="flex-shrink-0 p-1 bg-brand-100 rounded text-brand-600 mr-4 mt-1">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.label}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SectionTitle subtitle="Case Studies" title="Proven Success Stories" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm group">
              <div className="h-48 bg-brand-900 relative">
                <div className="absolute inset-0 bg-brand-800 opacity-50 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="bg-brand-accent text-xs font-bold px-2 py-1 rounded text-white mb-2 inline-block">CASE STUDY</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 text-brand-900">{study.title}</h3>
                <p className="text-brand-600 font-semibold text-sm mb-4">{study.result}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{study.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CareersPage: React.FC = () => (
  <div className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <SectionTitle subtitle="Careers" title="Build the Future With Us" />
      <p className="text-xl text-gray-600 mb-12">
        Join LatitudeNode and grow with a company shaping tomorrow’s technology. 
        A culture of diversity, innovation, and continuous learning awaits.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {[
          "Global opportunities in IT consulting & Dev.",
          "Flexible hybrid work options.",
          "Robust career advancement.",
          "Competitive benefits."
        ].map((offer, i) => (
          <div key={i} className="bg-gray-50 p-6 rounded-lg flex items-center space-x-4">
            <div className="bg-white p-2 rounded-full shadow-sm text-brand-600">
               <Users className="w-5 h-5" />
            </div>
            <span className="font-medium text-gray-800 text-left">{offer}</span>
          </div>
        ))}
      </div>

      <div className="bg-brand-900 text-white rounded-2xl p-12 relative overflow-hidden">
         <div className="relative z-10">
           <h3 className="text-2xl font-bold mb-4">Ready to make an impact?</h3>
           <p className="text-gray-300 mb-8">We are always looking for exceptional talent.</p>
           <Link to="/contact" className="inline-block bg-brand-accent hover:bg-teal-400 text-brand-900 font-bold py-3 px-8 rounded-lg transition-colors">
             View Openings & Contact Us
           </Link>
         </div>
      </div>
    </div>
  </div>
);

const ContactPage: React.FC = () => (
  <div className="py-20 bg-gray-50 min-h-screen">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle subtitle="Contact Us" title="Let’s Build What’s Next" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-10 bg-brand-900 text-white">
          <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
          <p className="text-gray-300 mb-10">Have a project in mind or looking for a technology partner? Let’s collaborate to turn your digital vision into reality.</p>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-brand-accent mt-1" />
              <div>
                <p className="font-semibold text-lg">Headquarters</p>
                <p className="text-gray-400">Hyderabad, India</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-brand-accent mt-1" />
              <div>
                <p className="font-semibold text-lg">Email</p>
                <p className="text-gray-400">info@lattitudenode.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-brand-accent mt-1" />
              <div>
                <p className="font-semibold text-lg">Phone</p>
                <p className="text-gray-400">+91-XXXXXXXXXX</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-brand-800">
             <h4 className="font-semibold mb-4 text-brand-accent">Partners & Alliances</h4>
             <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                <span className="flex items-center"><ExternalLink className="w-3 h-3 mr-1"/> AWS</span>
                <span className="flex items-center"><ExternalLink className="w-3 h-3 mr-1"/> Microsoft</span>
                <span className="flex items-center"><ExternalLink className="w-3 h-3 mr-1"/> OpenAI</span>
             </div>
          </div>
        </div>

        <div className="p-10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-lg transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;