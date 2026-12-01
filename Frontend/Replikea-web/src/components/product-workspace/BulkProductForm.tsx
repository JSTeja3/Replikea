
import { useState } from "react";
import type { Product, BulkUpdateProductData } from "../../types/Product";

interface BulkProductFormProps {
  selectedProducts: Product[];
  onCancel: () => void;
  onSave: (updateData: BulkUpdateProductData) => void;
}

function getCommonValue<T>(values: T[]): T | undefined {
  if (values.length === 0) return undefined;

  const firstValue = values[0];

  return values.every((value) => value === firstValue)
    ? firstValue
    : undefined;
}

function BulkProductForm({selectedProducts, onCancel, onSave}: BulkProductFormProps) {
  // Determine which values are shared across all selected products.
  const productNumber = getCommonValue(
    selectedProducts.map((product) => product.productNumber),
  );

  const name = getCommonValue(
    selectedProducts.map((product) => product.name),
  );

  const initialCategory = getCommonValue(
    selectedProducts.map((product) => product.category),
  );

  const initialQuantity = getCommonValue(
    selectedProducts.map((product) => product.quantity),
  );

  const status = getCommonValue(
    selectedProducts.map((product) => product.status),
  );

  const initialLength = getCommonValue(
    selectedProducts.map((product) => product.dimensions.length),
  );

  const initialBreadth = getCommonValue(
    selectedProducts.map((product) => product.dimensions.breadth),
  );

  const initialHeight = getCommonValue(
    selectedProducts.map((product) => product.dimensions.height),
  );

  // Editable fields.
  const [category, setCategory] = useState(initialCategory ?? "");

  const [quantity, setQuantity] = useState(
    initialQuantity !== undefined ? String(initialQuantity) : "",
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSave() {
    const updateData: BulkUpdateProductData = {};

    // Include Category only if the user changed it.
    if (category !== (initialCategory ?? "")) {
      if (!category.trim()) {
        setErrors({ category: "Please select a category." });
        return;
      }

      updateData.category = category;
    }

    // Include Quantity only if the user changed it.
    if (
      quantity !==
      (initialQuantity !== undefined ? String(initialQuantity) : "")
    ) {
      const quantityValue = Number(quantity);

      if (
        !quantity.trim() ||
        !Number.isInteger(quantityValue) ||
        quantityValue <= 0
      ) {
        setErrors({ quantity: "Enter a valid positive whole number." });
        return;
      }

      updateData.quantity = quantityValue;
    }

    if (Object.keys(updateData).length === 0) {
      onCancel();  
      return;
    }

    onSave(updateData);
  }

  return (
    <form
      className="product-form"
      onSubmit={(event) => {
        event.preventDefault();
        handleSave();
      }}
    >
      <div className="product-form-header">
        <div>
          <h2>Edit Product(s)</h2>
          <p>Update the product information.</p>
        </div>
      </div>

      {/* Read-only information */}
      <div className="product-readonly-info">
        <div className="readonly-field">
          <span className="readonly-label">Product Number</span>
          <span className="readonly-value">
            {productNumber ?? "Multiple values"}
          </span>
        </div>

        <div className="readonly-field">
          <span className="readonly-label">Status</span>

          {status ? (
            <span className={`product-status ${status.toLowerCase()}`}>
              {status}
            </span>
          ) : (
            <span className="readonly-value">Multiple values</span>
          )}
        </div>
      </div>

      <div className="product-form-body">
        {/* Basic Information */}
        <section className="product-form-section">
          <h3>Basic Information</h3>

          <div className="product-basic-fields">
            <div className="form-field bulk-readonly-field">
              <label htmlFor="bulk-product-name">Product Name</label>
              <input
                id="bulk-product-name"
                type="text"
                value={name ?? ""}
                placeholder="Multiple values"
                disabled
              />
            </div>

            <div className="form-field">
              <label htmlFor="bulk-category">Category</label>
              <select
                id="bulk-category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    category: "",
                  }));
                }}
                aria-invalid={Boolean(errors.category)}
              >
                <option value="">
                  {initialCategory === undefined
                    ? "Multiple values"
                    : "Select category"}
                </option>
                <option value="Beds">Beds</option>
              </select>

              {errors.category && (
                <span className="field-error">{errors.category}</span>
              )}
            </div>
          </div>
        </section>

        {/* Inventory and Dimensions */}
        <section className="product-form-section">
          <h3>Inventory and Packaging</h3>

          <div className="product-measurement-fields">
            <div className="form-field ">
              <label htmlFor="bulk-quantity">Quantity</label>
              <input
                id="bulk-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(event) => {
                  setQuantity(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    quantity: "",
                  }));
                }}
                placeholder={
                  initialQuantity === undefined
                    ? "Multiple values"
                    : "Enter quantity"
                }
                aria-invalid={Boolean(errors.quantity)}
              />

              {errors.quantity && (
                <span className="field-error">{errors.quantity}</span>
              )}
            </div>

            {[
              { id: "length", label: "Length", value: initialLength },
              { id: "breadth", label: "Breadth", value: initialBreadth },
              { id: "height", label: "Height", value: initialHeight },
            ].map((dimension) => (
              <div className="form-field bulk-readonly-field" key={dimension.id}>
                <label htmlFor={`bulk-${dimension.id}`}>
                  {dimension.label} (mm)
                </label>

                <input
                  id={`bulk-${dimension.id}`}
                  type="text"
                  value={
                    dimension.value !== undefined
                      ? dimension.value
                      : ""
                  }
                  placeholder="Multiple values"
                  disabled
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="product-form-footer">
        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="save-button">
          Save Changes
        </button>
      </div>
    </form>
  );
}

export default BulkProductForm;
