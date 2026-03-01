import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BrandInfo {
    about: string;
    tagline: string;
}
export interface Product {
    id: bigint;
    gsm: bigint;
    inStock: boolean;
    name: string;
    description: string;
    additionalImages: Array<string>;
    sizes: Array<string>;
    imageUrl: string;
    category: Category;
    price: bigint;
}
export enum Category {
    puffPrint = "puffPrint",
    limitedEdition = "limitedEdition",
    heavyPrint = "heavyPrint"
}
export interface backendInterface {
    addProduct(name: string, description: string, price: bigint, category: Category, imageUrl: string, additionalImages: Array<string>, inStock: boolean, sizes: Array<string>): Promise<bigint>;
    getAllProducts(): Promise<Array<Product>>;
    getBrandInfo(): Promise<BrandInfo>;
    getProduct(id: bigint): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    initialize(): Promise<void>;
    removeProduct(id: bigint): Promise<void>;
    updateBrandInfo(tagline: string, about: string): Promise<void>;
    updateProduct(id: bigint, name: string, description: string, price: bigint, category: Category, imageUrl: string, additionalImages: Array<string>, inStock: boolean, sizes: Array<string>): Promise<void>;
}
