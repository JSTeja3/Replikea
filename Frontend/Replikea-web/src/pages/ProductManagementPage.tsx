import { useState } from "react";
import ProductToolbar from "../components/product-workspace/ProductToolbar";
import RecordList from "../components/product-workspace/RecordList";
import ProductForm from "../components/product-workspace/ProductForm";
import type { Product } from "../types/Product";

const sampleProducts: Product[] = [
  {
    id: 1,
    productNumber: "BED-001",
    name: "King Size Bed",
    category: "Beds",
    status: "Active",
    updatedAt: "Today",
  },
  {
    id: 2,
    productNumber: "BED-002",
    name: "Queen Size Bed",
    category: "Beds",
    status: "Inactive",
    updatedAt: "Yesterday",
  },
  {
    id: 3,
    productNumber: "BED-003",
    name: "Single Wooden Bed",
    category: "Beds",
    status: "Draft",
    updatedAt: "18 Nov 2026",
  },
  {
    id: 4,
    productNumber: "BED-003",
    name: "Single Wooden Bed",
    category: "Beds",
    status: "Draft",
    updatedAt: "18 Nov 2026",
  },
  {
    id: 5,
    productNumber: "BED-003",
    name: "Single Wooden Bed",
    category: "Beds",
    status: "Draft",
    updatedAt: "18 Nov 2026",
  },
  {
    id: 6,
    productNumber: "BED-003",
    name: "Single Wooden Bed",
    category: "Beds",
    status: "Draft",
    updatedAt: "18 Nov 2026",
  },
  {
    id: 7,
    productNumber: "BED-003",
    name: "Single Wooden Bed",
    category: "Beds",
    status: "Draft",
    updatedAt: "18 Nov 2026",
  },
];

function ProductManagementPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    sampleProducts[0],
  );
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>(sampleProducts);

  function handleToggleProductSelection(productId: number) {
    setSelectedProductIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  }

  function handleSaveProduct(productData: Omit<Product, "id">) {
    const newProduct: Product = {
      id: Math.max(0, ...products.map((product) => product.id)) + 1,
      ...productData,
    };

    setProducts((previous) => [...previous, newProduct]);

    setSelectedProduct(newProduct);
    setIsCreatingProduct(false);
  }

  return (
    <div className="product-management-page">
      <div className="page-heading">
        <h1>Product Management</h1>
        <p>Manage and maintain your product information.</p>
      </div>
      <ProductToolbar onCreateClick={() => setIsCreatingProduct(true)} />
      <div className="product-workspace">
        <section className="product-list-panel">
          <div className="panel-heading">
            <h2>Products</h2>
            <span>{products.length} products</span>
          </div>
          {!isCreatingProduct ? (
            <RecordList
              products={products}
              selectedProductId={selectedProduct?.id ?? null}
              selectedProductIds={selectedProductIds}
              onSelectProduct={setSelectedProduct}
              onToggleProductSelection={handleToggleProductSelection}
            />
          ) : (
            <div className="record-list-empty">No products to display</div>
          )}
        </section>

        <section className="product-editor-panel">
          {isCreatingProduct && (
            <ProductForm
              mode="create"
              onCancel={() => setIsCreatingProduct(false)}
              onSave={handleSaveProduct}
            />
          )}
        </section>
      </div>
    </div>
  );
}

export default ProductManagementPage;
