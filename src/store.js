import { configureStore } from '@reduxjs/toolkit';
//function from @reduxjs/toolkit, used to create the Redux store.
import cartReducer from './Components/CartSlice';

const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

export default store;