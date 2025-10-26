import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name : "cart",
    initialState : {
        items : ["burger", "pizza"],
    },
    reducers : {
        addItem : (state, action) => {
            // Vanilla(older) Redux => DONT MUTATE THE STATE, returning was mandatory
            //const newState = (action.payload) 
            //newState.items.push(action.payload);
            //return newState;
            //Now modern redux does all these things using Immer library

            //Redux Toolkit
            //mutating the state here
            state.items.push(action.payload);
        },
        removeItem : (state) => {
            state.items.pop();
        },
        clearCart : (state) => {
            state.items.length = 0;//[] it does not work
        }
    }
});


//here in the code addItem, removeItem, createCart are actions and functions that are used to add, remove and clear items from the cart 
//are actually reducers here

export const {addItem, removeItem, clearCart} =  cartSlice.actions;

export default cartSlice.reducer;