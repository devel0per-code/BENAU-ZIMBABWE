import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl mb-4">BENAU ZIMBABWE</h3>
            <p className="text-gray-400 mb-4">
              Leading provider of quality agricultural equipment in Zimbabwe. 
              Committed to supporting farmers with reliable machinery and excellent service.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/" className="hover:text-maroon-400 transition-colors" title="Facebook" aria-label="Facebook" target="_blank" rel="noreferrer">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/" className="hover:text-maroon-400 transition-colors" title="Twitter" aria-label="Twitter" target="_blank" rel="noreferrer">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/" className="hover:text-maroon-400 transition-colors" title="Instagram" aria-label="Instagram" target="_blank" rel="noreferrer">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/" className="hover:text-maroon-400 transition-colors" title="TikTok" aria-label="TikTok" target="_blank" rel="noreferrer">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M9 3v10.5A4.5 4.5 0 1 0 13.5 18V7h3V3h-7.5z" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#products" className="hover:text-maroon-400 transition-colors">Products</a></li>
              <li><a href="#about" className="hover:text-maroon-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-maroon-400 transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-maroon-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl mb-4">Contact Information</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-maroon-400 flex-shrink-0 mt-1" />
                <span>Zimbabwe</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-maroon-400 flex-shrink-0" />
                <span>+263 71 970 7774</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-maroon-400 flex-shrink-0" />
                <span>info@benau.co.zw</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Benau Zimbabwe. All rights reserved. | Agricultural Equipment Specialists</p>
        </div>
      </div>
    </footer>
  );
}
