import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Trust from "@/components/Trust";
import Reviews from "@/components/Reviews";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Trust />
        <Reviews />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
}
