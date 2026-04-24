import Topbar from "./components/Topbar";
import CategoryBar from "./components/CategoryBar";
import HeroSection from "./components/HeroSection";
import FeatureBar from "./components/FeatureBar";
import FeaturedCategories from "./components/FeaturedCategories";
import ProductSlider from "./components/ProductSlider";
import NewTrends from "./components/NewTrends";
import FeaturedProducts from "./components/FeaturedProducts";
import NewArrival from "./components/NewArrival";
import ACDeals from "./components/ACDeals";
import HomeAppliances from "./components/HomeAppliances";
import TopBrandProducts from "./components/TopBrandProducts";
import InfoCards from "./components/InfoCards";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-gray-50">

      {/* TOPBAR */}
      <Topbar />

      {/* CATEGORY */}
      <CategoryBar />

      {/* HERO */}
      <HeroSection />

      {/* FEATURES */}
      <FeatureBar />

      {/* SECTIONS */}
      <FeaturedCategories />
      <ProductSlider />
      <NewTrends />
      <FeaturedProducts />
      <NewArrival />
      <ACDeals />
      <HomeAppliances />
      <TopBrandProducts />
      <InfoCards />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}