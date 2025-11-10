import React from "react";

const Subscription = () => {
  return (
    <section className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-green-800 mb-4">Subscription Plans</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Choose the perfect plan to receive fresh farm products delivered to your door.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Basic Plan */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-green-700 mb-2">Basic</h3>
          <p className="text-gray-600 mb-4">Weekly delivery of seasonal fruits and vegetables.</p>
          <p className="text-green-800 font-bold text-xl mb-4">$19.99 / month</p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Subscribe
          </button>
        </div>

        {/* Standard Plan */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-2 border-green-600">
          <h3 className="text-2xl font-semibold text-green-700 mb-2">Standard</h3>
          <p className="text-gray-600 mb-4">Includes fruits, vegetables, and dried goods. Bi-weekly delivery.</p>
          <p className="text-green-800 font-bold text-xl mb-4">$29.99 / month</p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Subscribe
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold text-green-700 mb-2">Premium</h3>
          <p className="text-gray-600 mb-4">All-inclusive box with recipes, snacks, and weekly delivery.</p>
          <p className="text-green-800 font-bold text-xl mb-4">$49.99 / month</p>
          <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default Subscription;
