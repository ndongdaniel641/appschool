import { createAsyncThunk } from "@reduxjs/toolkit";
import { Configuration, ProductControllerApi, type Product } from "../../api";

const api = new ProductControllerApi(new Configuration());

export const getAllProducts = createAsyncThunk("product/getAllProducts", async () => {
    try {
        const response = await api.getAllProducts();
        return response.data;
    } catch (error) {
        throw error;
    }
});

export const getOneProduct = createAsyncThunk("product/getOneProduct", async (id: number) => {
    try {
        const response = await api.getProductById(id);
        return response.data;
    } catch (error) {
        throw error;
    }
});

export const createProduct = createAsyncThunk("product/createProduct", async (product: Product) => {
    try {
        const response = await api.createProduct(product);
        return response.data;
    } catch (error) {
        throw error;
    }
});

export const updateProduct = createAsyncThunk("product/updateProduct", async (product: Product) => {
    try {
        const response = await api.updateProduct(product.id as number, product);
        return response.data;
    } catch (error) {
        throw error;
    }
});

export const deleteProduct = createAsyncThunk("product/deleteProduct", async (id: number) => {
    try {
        const response = await api.deleteProduct(id);
        return response.data;
    } catch (error) {
        throw error;
    }
});
