import React, { useState } from "react";
import { toast } from "react-toastify";

const ModelCrad = ({ model, carts, setCarts }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubscribed(true);
    const existingCart = carts.find((cart) => cart.id === model.id);
    if (existingCart) {
      toast.error("You have already subscribed to this model!");
      return;
    }
    setCarts([...carts, model]);

    toast.success("Subscription successful! Model added to cart.");
  };

  return (
    <div className="w-11/12 mx-auto">
      <div
        key={model.id}
        className="shadow-lg rounded-lg border overflow-hidden border-zinc-300 "
      >
        <div className="flex justify-center items-center h-56 bg-zinc-200">
          <img
            className="h-40 w-40 object-contain"
            src={model.image}
            alt={model.title}
          />
        </div>

        <div className="p-6 py-5 text-start">
          <p className="text-3xl font-bold pb-4">{model.title}</p>
          <p className="text-gray-600">{model.description}</p>
          <p className="text-3xl font-bold pt-2">
            ${model.price.toFixed(2)}{" "}
            <span className="text-lg text-gray-500">/month</span>
          </p>

          <button
            onClick={handleSubscribe}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-2xl w-full mt-4"
          >
            {isSubscribed ? "Subscribed" : "Subscribe Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModelCrad;
