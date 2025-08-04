import "./App.css";
import { Header } from "../components/header";
import { MainContent } from "../components/MainContent";
import { ProductSection } from "../components/ProductSection";
import { AccordionFAQ } from "../components/AccordionFAQ";
import { Footer } from "../components/Footer";



function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <AccordionFAQ />
      <Footer />
    </div>
  );
}

export default App;
