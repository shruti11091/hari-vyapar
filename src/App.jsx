import coffeeImg from './assets/coffee.avif'
import coffeeProductsImg from './assets/coffee-products.avif'
import spicesImg from './assets/spices.avif'
import shippingImg from './assets/shipping.avif'
import { FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import founder1Img from './assets/founder1.jpeg'
import founder2Img from './assets/founder2.jpeg'
export default function HariExportsWebsite() {

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  country: "",
  product: "",
  message: "",
});

const sendEmail = (e) => {
  e.preventDefault();

  emailjs.send(
    "service_rg5ibt9",
    "template_rtvhcru",
     {
    name: formData.name,
    email: formData.email,
    country: formData.country,
    product: formData.product,
    message: formData.message,
  },
    "3DqaqUmmsivPDWfE2"
  )
  .then(() => {
    alert("Inquiry sent successfully!");
  })
  .catch((error) => {
    console.log(error);
    alert("Failed to send inquiry.");
  });
};
  const coffeeProducts = [
    'Green Coffee Beans',
    'Arabica Coffee',
    'Robusta Coffee',
    'Roasted Coffee'
  ];

  const spiceProducts = [
    'Turmeric',
    'Black Pepper',
    'Cardamom',
    'Red Chilli'
  ];

  const features = [
    'Global Export Expertise',
    'Premium Quality Assurance',
    'Competitive Pricing',
    'Timely Worldwide Delivery',
    'International Logistics',
    'Custom Packaging'
  ];

  const process = [
    'Inquiry',
    'Product Selection',
    'Sampling',
    'Production',
    'Quality Check',
    'Worldwide Shipping'
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">Hari Vyapar</h1>

          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-orange-600 transition">About</a>
            <a href="#products" className="hover:text-orange-600 transition">Products</a>
            <a href="#process" className="hover:text-orange-600 transition">Process</a>
            <a href="#contact" className="hover:text-orange-600 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-36 pb-24 px-6 bg-gradient-to-br from-[#f7f3ee] via-white to-[#ece7df]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_#000_0%,_transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-orange-700 mb-4 font-semibold">
              Premium Indian Export Company
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Premium Coffee & Spice Exports
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-xl">
              Hari Vyapar delivers high-quality Indian coffee and spices to international markets with trusted sourcing, global logistics, and premium packaging solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#products"
                className="bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition shadow-xl inline-block"
              >
                Explore Products
              </a>

              <a
                href="#contact"
                className="border border-black px-8 py-4 rounded-full hover:bg-black hover:text-white transition inline-block"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-200">
              <img
               src={coffeeImg}
               alt="Premium Indian Coffee Beans For Export"
                className="w-full h-[550px] object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -left-8 bg-white shadow-2xl rounded-3xl p-6 border border-gray-100 w-64">
              <p className="text-sm text-gray-500 mb-2">Global Reach</p>
              <h3 className="text-2xl font-bold">25+ Countries</h3>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
            About Us
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-8">
            Trusted Indian Export Partner
          </h2>

          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Hari Vyapar specializes in sourcing and exporting premium coffee beans and authentic Indian spices to buyers across the world. We focus on quality assurance, reliable supply chains, export compliance, and timely international delivery.
          </p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 px-6 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
              Our Products
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Coffee & Spice Exports
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Coffee Card */}
            <div className="group bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100 hover:-translate-y-2 transition duration-300">
              <img
                src={coffeeProductsImg}
                alt="Coffee"
                className="h-72 w-full object-cover"
              />

              <div className="p-10">
                <h3 className="text-3xl font-bold mb-6">Coffee Exports</h3>

                <div className="grid grid-cols-2 gap-4">
                  {coffeeProducts.map((item) => (
                    <div
                      key={item}
                      className="bg-[#f8f5ef] rounded-2xl p-4 font-medium hover:bg-black hover:text-white transition"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Spices Card */}
            <div className="group bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100 hover:-translate-y-2 transition duration-300">
              <img
              src={spicesImg}
                alt="Premium Indian Spices Export Supplier"
                className="h-72 w-full object-cover"
              />

              <div className="p-10">
                <h3 className="text-3xl font-bold mb-6">Spice Exports</h3>

                <div className="grid grid-cols-2 gap-4">
                  {spiceProducts.map((item) => (
                    <div
                      key={item}
                      className="bg-[#f8f5ef] rounded-2xl p-4 font-medium hover:bg-black hover:text-white transition"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Built For Global Trade
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature}
                className="bg-white rounded-3xl border border-gray-100 shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-black mb-6"></div>
                <h3 className="text-2xl font-bold mb-4">{feature}</h3>
                <p className="text-gray-600 leading-relaxed">
                  Professional export solutions designed for international buyers and distributors.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Process */}
      <section id="process" className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-sm text-orange-400 font-semibold mb-4">
              Export Process
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Simple & Transparent Workflow
            </h2>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {process.map((step, index) => (
              <div
                key={step}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 text-center"
              >
                <div className="text-orange-400 text-5xl font-black mb-4">
                  0{index + 1}
                </div>
                <h3 className="font-semibold text-lg">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Market */}
      <section className="py-24 px-6 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
              Global Presence
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Serving International Markets
            </h2>

            <div className="flex flex-wrap gap-4">
              {[
  'Germany',
  'Italy',
  'Russia',
  'Turkey',
  'United Arab Emirates',
  'United States',
  'Middle East',
  'Asia Pacific'
].map((region) => (
                <div
                  key={region}
              className="px-6 py-3 bg-white rounded-full shadow-lg border border-gray-200 font-medium hover:bg-black hover:text-white transition cursor-pointer"
                >
                  {region}
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
             src={shippingImg}
              alt="Global Shipping"
              className="rounded-[40px] shadow-2xl h-[450px] object-cover w-full"
            />
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
            Certifications
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-14">
            Compliance & Quality Standards
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['IEC', 'APEDA', 'Coffee Board', 'FSSAI'].map((cert) => (
              <div
                key={cert}
                className="bg-[#f8f5ef] rounded-3xl p-10 text-2xl font-bold shadow-lg"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-orange-400 font-semibold mb-4">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-16">
            Trusted By International Buyers
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white/10 border border-white/10 backdrop-blur-lg rounded-3xl p-8 text-left"
              >
                <p className="text-gray-300 leading-relaxed mb-6">
                  Hari Vyapar delivered exceptional product quality and smooth export coordination. Highly recommended for global sourcing.
                </p>

                <h4 className="font-bold text-lg">International Buyer</h4>
              </div>
            ))}
          </div>
          
        </div>
      </section>



      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-[#faf7f2] rounded-[40px] p-10 md:p-16 shadow-2xl border border-gray-100">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-sm text-orange-700 font-semibold mb-4">
              Contact Us
            </p>

            <h2 className="text-4xl md:text-5xl font-black">
              Start Your Import Journey
            </h2>
          </div>
  <form onSubmit={sendEmail}>
          <div className="grid md:grid-cols-2 gap-6">
           
           <input
  type="text"
  placeholder="Full Name"
  value={formData.name}
  onChange={(e) =>
    setFormData({
      ...formData,
      name: e.target.value,
    })
  }
  className="p-5 rounded-2xl border border-gray-200 bg-white outline-none"
/>

       <input
  type="email"
  placeholder="Email Address"
  value={formData.email}
  onChange={(e) =>
    setFormData({
      ...formData,
      email: e.target.value,
    })
  }
  className="p-5 rounded-2xl border border-gray-200 bg-white outline-none"
/>

       <input
  type="text"
  placeholder="Country"
  value={formData.country}
  onChange={(e) =>
    setFormData({
      ...formData,
      country: e.target.value,
    })
  }
  className="p-5 rounded-2xl border border-gray-200 bg-white outline-none"
/>

         <input
  type="text"
  placeholder="Product Interest"
  value={formData.product}
  onChange={(e) =>
    setFormData({
      ...formData,
      product: e.target.value,
    })
  }
  className="p-5 rounded-2xl border border-gray-200 bg-white outline-none"
/>
          </div>

      <textarea
  placeholder="Your Message"
  rows={6}
  value={formData.message}
  onChange={(e) =>
    setFormData({
      ...formData,
      message: e.target.value,
    })
  }
  className="w-full mt-6 p-5 rounded-2xl border border-gray-200 bg-white outline-none"
></textarea>

          <button type="submit" className="mt-8 bg-black text-white px-10 py-5 rounded-full hover:scale-105 transition shadow-xl">
            Send Inquiry
          </button>
          </form>
        </div>
      </section>

{/* Founders */}
<section id="about" className="py-12 px-6 bg-[#faf7f2]">
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold">
        Meet The Founders
      </h2>
    </div>

    <div className="grid md:grid-cols-2 gap-6">

      {/* Founder 1 */}
      <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-4">
        <img
          src={founder2Img}
          alt="Founder 1"
          className="w-24 h-24 rounded-full object-cover"
        />

        <div>
          <h3 className="text-xl font-bold">
            Gautam Lakhani
          </h3>

          <p className="text-orange-700 text-sm mb-2">
            Founder
          </p>

          <p className="text-gray-600 text-sm">
            Focused on international trade, sourcing and building
            long-term relationships with global buyers.
          </p>
        </div>
      </div>

      {/* Founder 2 */}
      <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-4">
        <img
          src={founder1Img}
          alt="Founder 2"
          className="w-24 h-24 rounded-full object-cover"
        />

        <div>
          <h3 className="text-xl font-bold">
           Shruti Rai
          </h3>

          <p className="text-orange-700 text-sm mb-2">
            Co-Founder
          </p>

          <p className="text-gray-600 text-sm">
            Dedicated to quality assurance, logistics and delivering
            premium Indian products worldwide.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>

      {/* Footer */}
<footer className="bg-black text-white py-12 px-6">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10">

    {/* Company Info */}
    <div className="text-center md:text-left">
      <h3 className="text-3xl font-bold mb-3">
        Hari Vyapar
      </h3>

      <p className="text-gray-400 max-w-sm leading-relaxed">
        Premium Coffee & Spice Exports From India.
        Delivering quality products to global markets with
        reliability, trust, and excellence.
      </p>
    </div>

    {/* Social Links */}
    <div className="flex gap-10">

      {/* Instagram */}
      <a
        href="https://instagram.com/hari.vyapar"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center group"
      >
        <FaInstagram
          size={38}
          className="text-pink-500 group-hover:scale-110 transition"
        />

        <span className="mt-2 text-sm text-gray-300 group-hover:text-white">
          @hari.vyapar
        </span>
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/gautam-lakhani-816522412/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center group"
      >
        <FaLinkedin
          size={38}
          className="text-blue-500 group-hover:scale-110 transition"
        />

        <span className="mt-2 text-sm text-gray-300 group-hover:text-white">
          Gautam Lakhani
        </span>
      </a>

      {/* Email */}
      <a
        href="mailto:narayanexportss@gmail.com"
        className="flex flex-col items-center group"
      >
        <FaEnvelope
          size={38}
          className="text-red-500 group-hover:scale-110 transition"
        />

        <span className="mt-2 text-sm text-gray-300 group-hover:text-white">
          narayanexportss@gmail.com
        </span>
      </a>

    </div>
  </div>

  <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} Hari Vyapar. All Rights Reserved.
  </div>
</footer>
         <a
        href="https://wa.me/919310189731?text=Namaste%20Hari%20Vyapar!%20I'm%20interested%20in%20your%20products.%20Please%20share%20details."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-16 h-16 hover:scale-110 transition duration-300"
        />
      </a>
    </div>
  );
}
