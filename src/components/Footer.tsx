import { Mail, Phone, MapPin } from "lucide-react";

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
              <a href="https://www.facebook.com/" className="hover:text-maroon-400 transition-colors" title="Facebook" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://twitter.com/" className="hover:text-maroon-400 transition-colors" title="Twitter" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.953 4.57a10 10 0 002.856-3.51 10.02 10.02 0 01-2.856 1.1 5.01 5.01 0 00-8.7 4.57c-4.144-.325-7.836-2.196-10.304-5.209-.43.738-.67 1.595-.67 2.51 0 1.738.886 3.27 2.23 4.16-.826-.026-1.603-.253-2.28-.627v.061c0 2.441 1.735 4.478 4.037 4.94-.423.116-.87.177-1.33.177-.325 0-.643-.025-.955-.074.644 2.013 2.51 3.476 4.715 3.519-1.726 1.35-3.903 2.155-6.27 2.155-.408 0-.81-.024-1.207-.07 2.232 1.43 4.88 2.264 7.73 2.264 9.276 0 14.33-7.686 14.33-14.33 0-.219-.005-.436-.016-.649.984-.714 1.838-1.6 2.514-2.61z"/></svg>
              </a>
              <a href="https://www.instagram.com/" className="hover:text-maroon-400 transition-colors" title="Instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0m0 22.5C6.201 22.5 1.5 17.799 1.5 12S6.201 1.5 12 1.5 22.5 6.201 22.5 12 17.799 22.5 12 22.5m3.106-11.25a3.105 3.105 0 11-6.21 0 3.105 3.105 0 016.21 0zm1.265-5.053a.75.75 0 110-1.5.75.75 0 010 1.5zm-4.371 11.803a4.605 4.605 0 110-9.21 4.605 4.605 0 010 9.21z"/></svg>
              </a>
              <a href="https://www.tiktok.com/" className="hover:text-maroon-400 transition-colors" title="TikTok" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.498 3.094c1.356 0 2.482-1.084 2.482-2.472S20.856 0 19.498 0s-2.482 1.084-2.482 2.472 1.125 2.472 2.482 2.472zm4.497 8.03c0 1.92 1.536 3.456 3.456 3.456 1.92 0 3.456-1.536 3.456-3.456s-1.536-3.456-3.456-3.456-3.456 1.536-3.456 3.456zM8.586 6.75c1.92 0 3.456-1.536 3.456-3.456S10.506 0 8.586 0 5.13 1.536 5.13 3.456 6.666 6.75 8.586 6.75zm10.628 0l3.456 5.625c.384.597.384 1.407.192 2.25-.192.843-.768 1.407-1.536 1.536-.768.128-1.536 0-2.016-.384l-2.496-1.92V16.5c0 2.016-1.536 3.456-3.456 3.456s-3.456-1.44-3.456-3.456v-4.32l-2.304 1.728c-.96.768-2.304.768-2.88 0-.576-.768-.384-1.92.192-2.688l6.336-8.064c.768-1.02 2.016-1.536 3.264-1.44h3.456z"/></svg>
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
            <h3 className="text-xl mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@benauzimbabwe.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+263 123 456 789</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Harare, Zimbabwe</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p> 2025 Benau Zimbabwe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
