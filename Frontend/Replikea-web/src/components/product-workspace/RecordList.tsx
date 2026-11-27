import type { Product } from "../../types/Product";

interface RecordListProps {
  products: Product[];
  selectedProductIds: number[];
  onRecordClick: (productId: number, ctrlKey: boolean) => void;
  onCheckboxChange: (productId: number) => void;
}

function RecordList({products, selectedProductIds, onRecordClick, onCheckboxChange}: RecordListProps) {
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
