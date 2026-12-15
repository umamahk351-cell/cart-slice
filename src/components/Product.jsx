import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtocart, clearCart, removefromcart } from "../redux/cartslice";

const Product = () => {
  const products = useSelector((state) => state.cart.products);
  const cart = useSelector((state) => state.cart.cart);

  const disptach=useDispatch()
  const totalprice=cart.reduce((acc,cucc)=>{
    return acc+cucc.price
  },0)
  console.log(totalprice);
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-8">
      {/* Main Container */}
      <div className="w-full max-w-[850px] rounded-xl bg-[#111111] px-6 py-8 shadow-lg">
        {/* Main Heading */}
        <h1 className="text-center text-3xl font-bold text-white mb-7">
          🛒 Shopping Cart
        </h1>

        {/* Products Heading */}
        <h2 className="text-xl font-bold text-white mb-4">🛍️ Products</h2>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {products?.map((product) => (
            <div
              key={product.id}
              className="bg-[#1d1d1d] rounded-lg p-3 shadow-md"
            >
              {/* Product Name & Price */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-semibold text-sm">
                  {product.name}
                </h3>

                <span className="text-gray-300 text-sm">
                  RS {product.price}
                </span>
              </div>

              {/* Add To Cart Button */}
              <button
                onClick={() => disptach(addtocart(product))}
                className="w-full bg-[#4caf50] hover:bg-[#45a049] 
         text-white text-xs font-medium 
        py-1.5 rounded-md transition duration-200"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[#292929] my-5"></div>

        <h2 className="text-xl font-bold text-white mb-4">🛒 Your Cart</h2>

        {/* Cart Items */}
        {cart?.length === 0 ? (
          <div className="flex justify-center py-4">
            <p className="text-gray-500 text-sm italic">No items in cart</p>
          </div>
        ) : (
          <div className="space-y-2">
            {cart?.map((item, index) => (
              <>
                <div
                  key={`${item.id}-${index}`}
                  className="bg-[#1d1d1d] rounded-lg px-4 py-3 flex items-center justify-between"
                >
                  {/* LEFT SIDE */}
                  <div>
                    <h3 className="text-white font-semibold text-sm">
                      {item.name}
                    </h3>

                    <p className="text-gray-400 text-sm">RS {item.price}</p>
                  </div>

                  {/* RIGHT SIDE */}
                  <button
                    onClick={() => disptach(removefromcart(item.id))}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-4 py-1.5 rounded-md"
                  >
                    Remove
                  </button>
                </div>
              
              </>
            ))}
              <div className="flex mt-8 justify-between">

                    {/* <h2 className="text-2xl text-white">RS {total}</h2> */}

                     <button
                    onClick={() => disptach(clearCart())}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs px-4 py-1.5 rounded-md"
                  >
                    Clear Cart
                  </button>
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs px-4 py-1.5 rounded-md"
                  >
                {totalprice}
                  </button>
                </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;