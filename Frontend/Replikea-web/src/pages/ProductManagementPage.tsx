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
  const [editMode, setEditMode] = useState<"single"|"bulk"|null>(null);

  function updateSelection(newSelection: number[]) {
    const selectionChanged =
      selectedProductIds.length !== newSelection.length ||
      !selectedProductIds.every((id) => newSelection.includes(id));

    if (selectionChanged) {
      setSelectedProductIds(newSelection);
      setEditMode(null);
    }
  }

  function handleEditClick() {
    if (selectedProductIds.length === 1) {
      setEditMode("single");
    } else if (selectedProductIds.length > 1) {
      setEditMode("bulk");
    }
  }

  function handleRecordClick(productId: number, ctrlKey: boolean) {
    if (!ctrlKey) {
      updateSelection([productId]);
      return;
    }

    const newSelection = selectedProductIds.includes(productId) ? 
                      selectedProductIds.filter((id) => id!=productId) : [...selectedProductIds, productId];

    updateSelection(newSelection);
  }

  function handleCheckboxChange(productId: number) {
    const newSelection = selectedProductIds.includes(productId) ? 
                      selectedProductIds.filter((id) => id!=productId) : [...selectedProductIds, productId];

    updateSelection(newSelection);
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
      <ProductToolbar
        onCreateClick={() => {
          setIsCreatingProduct(true);
          setEditMode(null);
        }}
        onEditClick={handleEditClick}
        selectedCount={selectedProductIds.length}
      />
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
          ) : editMode === "single" ? (
            <div>Single Product Edit — Coming next</div>
          ) : editMode === "bulk" ? (
            <div>Bulk Product Edit — Coming next</div>
          ) : (
            <div className="editor-empty-state">
              <PackageOpen className="editor-empty-icon" />

              <h3>
                {selectedProductIds.length > 0
                  ? "Product(s) Selected"
                  : "No Product Selected"}
              </h3>

              <p>
                {selectedProductIds.length > 0 ? (
                  <>
                    Click <strong>Edit</strong> to view or modify the selected
                    product(s).
                  </>
                ) : (
                  <>
                    Select a product or multiple products from the list and
                    click <strong>Edit</strong> to view or modify product
                    details.
                  </>
                )}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ProductManagementPage;
