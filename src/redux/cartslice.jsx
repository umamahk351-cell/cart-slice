import { createSlice } from "@reduxjs/toolkit";

let initail = {
  products: [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
    },
    {
      id: 2,
      name: "Phone",
      price: 20000,
    },
    {
      id: 3,
      name: "Camera",
      price: 20000,
    },
  ],
  cart:[]
};
const carSlice = createSlice({
  name: "cart",
  initialState:initail,
  reducers:{
  addtocart:(state,action)=>{
    state.cart.push(action.payload)
  },

  removefromcart:(state,action)=>{
    const daat=state.cart.filter((data)=> data.id!==action.payload)
    state.cart=daat
  },
  clearCart:(state,action)=>{
    state.cart=[]
  }
  }
});

export const {addtocart,removefromcart,clearCart}=carSlice.actions
export default carSlice.reducer
