export function Header() {
  return (
    <header className="bg-maroon-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/benau-logo.webp" alt="BENAU ZIMBABWE Logo" className="w-10 h-10" />
            <div>
              <h1 className="text-2xl">BENAU ZIMBABWE</h1>
              <p className="text-sm text-maroon-100">Agricultural Equipment Solutions</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#products" className="hover:text-maroon-200 transition-colors">Products</a>
            <a href="#about" className="hover:text-maroon-200 transition-colors">About</a>
            <a href="#contact" className="hover:text-maroon-200 transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
