import { createSlice } from "@reduxjs/toolkit";
import { initial } from "./initial";
import { CResponseApi } from "../types";
import { createProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "./thunk";

export const productSlice = createSlice({
    name: "product",
    initialState: initial,
    reducers: {
        createProductReset: (state) => {
            state.createProduct = CResponseApi.isIdle();
        },
        updateProductReset: (state) => {
            state.updateProduct = CResponseApi.isIdle();
        },
        deleteProductReset: (state) => {
            state.deleteProduct = CResponseApi.isIdle();
        },
        getAllProductsReset: (state) => {
            state.allProducts = CResponseApi.isIdle();
        },
        getOneProductReset: (state) => {
            state.oneProduct = CResponseApi.isIdle();
        }
    },
    extraReducers: (builder) => {
        builder
        // getAllProducts
        .addCase(getAllProducts.pending, (state) => {
            state.allProducts = CResponseApi.isLoading();
        })
        .addCase(getAllProducts.fulfilled, (state, action) => {
            state.allProducts = CResponseApi.isSuccess(action.payload);
        })
        .addCase(getAllProducts.rejected, (state, action) => {
            state.allProducts = CResponseApi.isError(action.error.message);
        })
        // getOneProduct
        .addCase(getOneProduct.pending, (state) => {
            state.oneProduct = CResponseApi.isLoading();
        })
        .addCase(getOneProduct.fulfilled, (state, action) => {
            state.oneProduct = CResponseApi.isSuccess(action.payload);
        })
        .addCase(getOneProduct.rejected, (state, action) => {
            state.oneProduct = CResponseApi.isError(action.error.message);
        })
        // createProduct
        .addCase(createProduct.pending, (state) => {
            state.createProduct = CResponseApi.isLoading();
        })
        .addCase(createProduct.fulfilled, (state, action) => {
            state.createProduct = CResponseApi.isSuccess(action.payload);
        })
        .addCase(createProduct.rejected, (state, action) => {
            state.createProduct = CResponseApi.isError(action.error.message);
        })
        // updateProduct
        .addCase(updateProduct.pending, (state) => {
            state.updateProduct = CResponseApi.isLoading();
        })
        .addCase(updateProduct.fulfilled, (state, action) => {
            state.updateProduct = CResponseApi.isSuccess(action.payload);
        })
        .addCase(updateProduct.rejected, (state, action) => {
            state.updateProduct = CResponseApi.isError(action.error.message);
        })
        // deleteProduct
        .addCase(deleteProduct.pending, (state) => {
            state.deleteProduct = CResponseApi.isLoading();
        })
        .addCase(deleteProduct.fulfilled, (state) => {
            state.deleteProduct = CResponseApi.isSuccess([]);
        })
        .addCase(deleteProduct.rejected, (state, action) => {
            state.deleteProduct = CResponseApi.isError(action.error.message);
        })
    }
})

export const {} = productSlice.actions
