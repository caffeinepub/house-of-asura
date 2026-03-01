import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BrandInfo, Product } from "../backend.d";
import { Category } from "../backend.d";
import { useActor } from "./useActor";

// ─── Mock / seed data (frontend-only) ───────────────────────────────────────

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "ASURA AWAKENS",
    description: "240 GSM puff print tee. The demon rises.",
    price: 1999n,
    category: Category.puffPrint,
    imageUrl: "/assets/generated/tshirt-puff-01.dim_800x900.jpg",
    additionalImages: [
      "/assets/generated/tshirt-puff-01-back.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-01-detail.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-01-worn.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-01-flat.dim_800x900.jpg",
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    gsm: 240n,
  },
  {
    id: 2n,
    name: "SKULL SOVEREIGN",
    description: "Heavy screen print. Mukut skull. Limited run.",
    price: 1799n,
    category: Category.heavyPrint,
    imageUrl: "/assets/generated/tshirt-heavy-01.dim_800x900.jpg",
    additionalImages: [
      "/assets/generated/tshirt-heavy-01-back.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-01-detail.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-01-worn.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-01-flat.dim_800x900.jpg",
    ],
    inStock: true,
    sizes: ["M", "L", "XL", "XXL"],
    gsm: 240n,
  },
  {
    id: 3n,
    name: "MANDALA RIOT",
    description: "Raised mandala puff print. Indian heritage meets street.",
    price: 2199n,
    category: Category.puffPrint,
    imageUrl: "/assets/generated/tshirt-puff-02.dim_800x900.jpg",
    additionalImages: [
      "/assets/generated/tshirt-puff-02-back.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-02-detail.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-02-worn.dim_800x900.jpg",
      "/assets/generated/tshirt-puff-02-flat.dim_800x900.jpg",
    ],
    inStock: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    gsm: 240n,
  },
  {
    id: 4n,
    name: "WARLORD SERIES",
    description: "Oversized warrior face. Drip print. Raw energy.",
    price: 1899n,
    category: Category.heavyPrint,
    imageUrl: "/assets/generated/tshirt-heavy-02.dim_800x900.jpg",
    additionalImages: [
      "/assets/generated/tshirt-heavy-02-back.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-02-detail.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-02-worn.dim_800x900.jpg",
      "/assets/generated/tshirt-heavy-02-flat.dim_800x900.jpg",
    ],
    inStock: true,
    sizes: ["S", "M", "L", "XL", "XXL"],
    gsm: 240n,
  },
];

export const MOCK_BRAND_INFO: BrandInfo = {
  tagline: "Born from mythology. Built for the streets.",
  about:
    "House of Asura is not just a brand — it's a state of mind. Rooted in the raw energy of Indian streets and the fierce spirit of ancient asuras, we make heavyweight streetwear for those who refuse to blend in. Every tee is 240 GSM, every print tells a story of power.",
};

// ─── Hooks ──────────────────────────────────────────────────────────────────

export function useInitialize() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.initialize();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return MOCK_PRODUCTS;
      try {
        const products = await actor.getAllProducts();
        return products.length > 0 ? products : MOCK_PRODUCTS;
      } catch {
        return MOCK_PRODUCTS;
      }
    },
    enabled: !isFetching,
    placeholderData: MOCK_PRODUCTS,
  });
}

export function useProductsByCategory(category: Category | "all") {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products", category],
    queryFn: async () => {
      if (!actor || category === "all") {
        if (category === "all") {
          if (!actor) return MOCK_PRODUCTS;
          try {
            const products = await actor.getAllProducts();
            return products.length > 0 ? products : MOCK_PRODUCTS;
          } catch {
            return MOCK_PRODUCTS;
          }
        }
        return MOCK_PRODUCTS.filter((p) => p.category === category);
      }
      try {
        const products = await actor.getProductsByCategory(category);
        return products.length > 0
          ? products
          : MOCK_PRODUCTS.filter((p) => p.category === category);
      } catch {
        return MOCK_PRODUCTS.filter((p) => p.category === category);
      }
    },
    enabled: !isFetching,
    placeholderData:
      category === "all"
        ? MOCK_PRODUCTS
        : MOCK_PRODUCTS.filter((p) => p.category === category),
  });
}

export function useBrandInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<BrandInfo>({
    queryKey: ["brandInfo"],
    queryFn: async () => {
      if (!actor) return MOCK_BRAND_INFO;
      try {
        return await actor.getBrandInfo();
      } catch {
        return MOCK_BRAND_INFO;
      }
    },
    enabled: !isFetching,
    placeholderData: MOCK_BRAND_INFO,
  });
}

export { Category };
