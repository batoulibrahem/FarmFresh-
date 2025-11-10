import React from "react";

const recipes = [
  {
    title: "Fresh Garden Salad",
    image: "https://source.unsplash.com/400x300/?salad",
    description: "A refreshing mix of lettuce, tomatoes, cucumbers, and herbs with lemon dressing.",
  },
  {
    title: "Roasted Veggie Bowl",
    image: "https://source.unsplash.com/400x300/?vegetables",
    description: "Oven-roasted seasonal vegetables served over quinoa with tahini sauce.",
  },
  {
    title: "Fruit Smoothie",
    image: "https://source.unsplash.com/400x300/?smoothie",
    description: "A blend of fresh berries, banana, and almond milk for a healthy boost.",
  },
];

const Recipes = () => {
  return (
    <section className="px-6 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-bold text-green-800 mb-8 text-center">Our Recipes</h2>
      <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
        Discover delicious and healthy recipes made with fresh farm ingredients. Perfect for every season!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-green-700 mb-2">{recipe.title}</h3>
              <p className="text-gray-600 text-sm">{recipe.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recipes;
