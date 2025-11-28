import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductGrid } from "./components/ProductGrid";
import { Footer } from "./components/Footer";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";

function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <ProductGrid />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:productId" element={<><Header /><ProductDetailsPage /><Footer /></>} />
        </Routes>
      </div>
    </Router>
  );
}
