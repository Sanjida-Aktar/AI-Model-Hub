import React from "react";
import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";

const totalPrice = (carts) => {
  return carts.reduce((sum, cart) => sum + cart.price, 0);
};

const Cart = ({ carts ,setCarts}) => {
  console.log(carts);

  const handleProceddToCheckout = () => 
  {
    setCarts([]);
    toast.success("Checkout successful! Thank you for your purchase.");
  }

  const handleDelete = (cart) => {
    setCarts(carts.filter((c) => c.id !== cart.id));
    toast.error("Item removed from cart!");
  };


  return (
    <div>
        <p className="text-3xl font-bold m-10  ">Your Carts :</p>
        {carts.length === 0 ? <p className="text-2xl text-center pb-10">Cart is empty</p> : <>
        <div className="my-5">
        {carts.map((cart) => (
          <div key={cart.id}>
            <div className="flex justify-between gap-20 border-2 border-gray-500 rounded-lg p-3 my-4 w-11/12 mx-auto">
              <div className="flex gap-3 p-2 ">
                <img
                  className="h-20 w-20 object-contain"
                  src={cart.image}
                  alt={cart.title}
                />
                <div>
                  <h2 className="text-3xl font-bold">{cart.title}</h2>
                  <h2 className="text-2xl font-bold">
                    ${cart.price}{" "}
                    <span className="text-xl text-gray-500">/month</span>
                  </h2>
                </div>
              </div>
              <button onClick={()=>handleDelete(cart)} className="bg-gray-200 px-4 py-0 my-6 rounded-[50%]">
                <MdDelete></MdDelete>{" "}
              </button>
            </div>
          </div>
        ))}
        <div className="bg-black rounded-lg w-11/12 mx-auto p-7 flex justify-between text-white">
          <h2 className="text-4xl font-bold">Total Price: </h2>
          <h2 className="text-4xl font-bold">${totalPrice(carts)}</h2>
        </div>

        <div className="w-11/12 mx-auto mt-5">                                                                                      
          <button onClick={handleProceddToCheckout} className=" bg-red-500 btn w-full text-3xl font-bold py-4  rounded-lg">
            Proceed to Checkout
          </button>{" "}
        </div>
      </div>
        </> }
      
    </div>
  );
};

export default Cart;
