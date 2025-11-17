import type { TProductState } from "./types";
import { CResponseApi } from "../types";

export const initial: TProductState = {
    allProducts: CResponseApi.isIdle(),
    oneProduct: CResponseApi.isIdle(),
    updateProduct: CResponseApi.isIdle(),
    deleteProduct: CResponseApi.isIdle(),
    createProduct: CResponseApi.isIdle()
}