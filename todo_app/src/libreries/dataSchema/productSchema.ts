import { z } from "zod";
import type { Product } from "../../api";

// ✅ Le schéma Zod validant les champs d'un Product
export const productSchema = z.object({
  name: z.string().min(1, "Le nom du produit est obligatoire"),
  quantity: z
    .number({ message: "La quantité doit être un nombre" })
    .positive("La quantité doit être supérieure à 0"),
  price: z
    .number({ message: "Le prix doit être un nombre" })
    .positive("Le prix doit être supérieur à 0"),
});

// ✅ Typage automatique à partir du schéma
export type ProductFormData = z.infer<typeof productSchema>;
