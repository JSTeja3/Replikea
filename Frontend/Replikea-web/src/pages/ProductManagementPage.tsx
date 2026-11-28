import { useState } from "react";
import ProductToolbar from "../components/product-workspace/ProductToolbar";
import RecordList from "../components/product-workspace/RecordList";
import ProductForm, {type CreateProductData} from "../components/product-workspace/ProductForm";
import type { Product } from "../types/Product";
import { PackageOpen } from "lucide-react";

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
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>(sampleProducts);

  function handleRecordClick(productId: number, ctrlKey: boolean) {
    if (!ctrlKey) {
      setSelectedProductIds([productId]);
      return;
    }

    setSelectedProductIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  }

  function handleCheckboxChange(productId: number) {
    setSelectedProductIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  }

  function handleSaveProduct(productData: CreateProductData) {
    const newProduct: Product = {
        id: Math.max(0, ...products.map(product => product.id)) + 1,
        productNumber: `TEMP-${Date.now()}`,
        ...productData,
        status: "Draft",
        updatedAt: "Today"
    };

    setProducts((previous) => [...previous, newProduct]);
    setIsCreatingProduct(false);
  }

  return (
    <div className="product-management-page">
      <ProductToolbar onCreateClick={() => setIsCreatingProduct(true)} />
      <div className="product-workspace">
        <section className="product-list-panel">
          <div className="panel-heading">
            <div className="panel-heading-info">
              <h2>Products</h2>
              <span>{products.length} products</span>
            </div>

            <span className="selected-count">
              Selected: {selectedProductIds.length}
            </span>
          </div>

          <RecordList
            products={isCreatingProduct ? [] : products}
            selectedProductIds={selectedProductIds}
            onRecordClick={handleRecordClick}
            onCheckboxChange={handleCheckboxChange}
            emptyState={isCreatingProduct ? "creating" : "empty"}
          />
        </section>

        <section className="product-editor-panel">
          {isCreatingProduct ? (
            <ProductForm
              mode="create"
              onCancel={() => setIsCreatingProduct(false)}
              onSave={handleSaveProduct}
            />
          ) : (
            <div className="editor-empty-state">
              <PackageOpen className="editor-empty-icon" />

              <h3>No Product Selected</h3>

              <p>
                Select a product or multiple products from the list and click{" "}
                <strong>Edit</strong> to view or modify product details.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProductManagementPage;
