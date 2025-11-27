import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-maroon-800 to-maroon-900 text-white py-20">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1744726010540-bf318d4a691f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6aW1iYWJ3ZSUyMGZhcm1pbmclMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzY0MjIyNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Zimbabwe farming landscape"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-5xl mb-4">Agricultural Equipment Catalogue</h2>
          <p className="text-xl mb-8 text-maroon-100">
            Quality farming machinery and equipment for modern agriculture in Zimbabwe. 
            Empowering farmers with reliable tools for success.
          </p>
          <a 
            href="#products" 
            className="inline-block bg-white text-maroon-900 px-8 py-3 rounded-lg hover:bg-maroon-50 transition-colors"
          >
            View Our Products
          </a>
        </div>
      </div>
    </section>
  );
}
