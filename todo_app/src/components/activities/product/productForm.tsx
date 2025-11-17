import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TextField, Button, Box, Typography } from "@mui/material";
import {
  productSchema,
  type ProductFormData,
} from "../../../libreries/dataSchema/productSchema";
import { createProduct } from "../../../state/product/thunk";
import type { Product } from "../../../api";
import { useAppDispatch } from "../../../state/store";

export default function ProductForm() {
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema as any),
    defaultValues: {
      name: "",
      quantity: 0,
      price: 0,
    },
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      dispatch(createProduct(data as Product));

      alert("Produit enregistré avec succès !");
      reset();
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: "0 auto",
        mt: 5,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: 2,
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Enregistrer un produit
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          label="Nom du produit"
          fullWidth
          margin="normal"
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          label="Quantité"
          type="number"
          fullWidth
          margin="normal"
          {...register("quantity", { valueAsNumber: true })}
          error={!!errors.quantity}
          helperText={errors.quantity?.message}
        />

        <TextField
          label="Prix"
          type="number"
          fullWidth
          margin="normal"
          {...register("price", { valueAsNumber: true })}
          error={!!errors.price}
          helperText={errors.price?.message}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          type="submit"
          sx={{ mt: 2 }}
        >
          Enregistrer
        </Button>
      </form>
    </Box>
  );
}
