import { useState } from "react";
import Hero from "../components/landing/Hero";
import CategoriesSection from "../components/landing/CategoriesSection";
import ProductsSection from "../components/landing/ProductsSection";
import Gallery from "../components/landing/Gallery";
import WhyChooseSection from "../components/landing/WhyChooseSection";
import CallToAction from "../components/landing/CallToAction";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <>
      <Hero />
      <CategoriesSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <ProductsSection
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <Gallery />
      <WhyChooseSection />
      <CallToAction />
    </>
  );
}
