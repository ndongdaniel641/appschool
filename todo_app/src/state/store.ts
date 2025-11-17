import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { productSlice } from "./product/slice";
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";

const reducer = combineReducers({
    product: productSlice.reducer
})

const store = configureStore({
    reducer
})

export default store

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
