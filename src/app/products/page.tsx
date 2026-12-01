import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import ProductSuite from "@/components/products/ProductSuite";
// import "./products.css";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="products-page">
        <ProductSuite />
      </main>
      <Footer />
    </>
  );
}