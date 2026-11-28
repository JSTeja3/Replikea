import type { Product } from "../../types/Product";
import { PackagePlus, SearchX, Package } from "lucide-react";

interface RecordListProps {
  products: Product[];
  selectedProductIds: number[];
  onRecordClick: (productId: number, ctrlKey: boolean) => void;
  onCheckboxChange: (productId: number) => void;
  emptyState: "creating" | "search" | "empty";
}

function RecordList({ products, selectedProductIds, onRecordClick, onCheckboxChange, emptyState,}: RecordListProps) {
  if (products.length === 0) {
    return (
      <div className="record-list">
        <div className="record-empty-state">
          {emptyState === "creating" && (
            <>
              <PackagePlus className="record-empty-icon" />
              <h3>Creating a new product</h3>
              <p>Your product list is hidden while you create a new product.</p>
            </>
          )}

          {emptyState === "search" && (
            <>
              <SearchX className="record-empty-icon" />
              <h3>No products found</h3>
              <p>Try a different search term or adjust your filters.</p>
            </>
          )}

          {emptyState === "empty" && (
            <>
              <Package className="record-empty-icon" />
              <h3>No products yet</h3>
              <p>Create your first product to get started.</p>
            </>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="record-list">
      {products.map((product) => {
        return (
          <div
            key={product.id}
            className={`record-item ${selectedProductIds.includes(product.id) ? "selected" : ""}`}
            onClick={(e) => onRecordClick(product.id, e.ctrlKey || e.metaKey)}
          >
            <div className="record-item-header">
              <input
                type="checkbox"
                className="record-checkbox"
                checked={selectedProductIds.includes(product.id)}
                onChange={() => onCheckboxChange(product.id)}
                onClick={(e) => e.stopPropagation()}
                aria-label={`Select ${product.name}`}
              />
              <span className="record-product-number">
                {product.productNumber}
              </span>

              <span
                className={`product-status ${product.status.toLowerCase()}`}
              >
                {product.status}
              </span>
            </div>
            <div className="record-content">
              <h3 title={product.name}>{product.name}</h3>
            </div>

            <div className="record-item-footer">
              <span>{product.category}</span>
              <span>Updated {product.updatedAt}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default RecordList;
