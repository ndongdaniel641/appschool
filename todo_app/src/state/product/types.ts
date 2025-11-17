import type { Customer } from "../../api";
import type { CResponseApi } from "../types";

export type TProductState = {
    allProducts: CResponseApi<Customer[]>;
    oneProduct: CResponseApi<Customer>;
    updateProduct: CResponseApi<Customer>;
    deleteProduct: CResponseApi<Customer>;
    createProduct: CResponseApi<Customer>;
}
    