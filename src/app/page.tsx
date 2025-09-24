'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-700 mb-4">
          Welcome to Bagify 👜
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Stylish. Durable. Versatile. Discover bags that match your lifestyle.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At Bagify, we offer a premium collection of handbags, backpacks, travel bags, and office bags. Our focus is on modern design, high-quality materials, and everyday comfort. Whether you're traveling, working, or heading out with friends — we've got the perfect bag for you.
        </p>
      </section>

      {/* Featured Bags */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-emerald-600 mb-8">
          Featured Bags
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Urban Backpack</h3>
            <p className="text-gray-700 text-sm">
              Perfect for daily use with multiple compartments, padded straps, and a sleek look.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Leather Office Bag</h3>
            <p className="text-gray-700 text-sm">
              Made with premium leather, ideal for laptops, documents, and meetings in style.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Weekend Travel Duffle</h3>
            <p className="text-gray-700 text-sm">
              Spacious and durable bag designed for short trips and weekend getaways.
            </p>
          </div>
        </div>
      </section>

      {/* About the Company */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-emerald-700">
          About Bagify
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Established in 2019, Bagify is a modern bag brand committed to quality, innovation, and everyday usability. Our mission is to create bags that blend fashion with function — so you never have to compromise on style or comfort.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
