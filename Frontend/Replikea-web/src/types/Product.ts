export interface Product{
    id: number;
    productNumber: string;
    name: string;
    category: string;
    quantity: number;
    dimensions: {
        length: number;
        breadth: number;
        height: number;
        unit: "mm";
    }
    status: "Draft" | "Created" | "Approved" | "Implemented" | "Inactive";
    updatedAt: string;
}

export interface BulkUpdateProductData {
  category?: string;
  quantity?: number;
}