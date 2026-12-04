import { useState } from "react";
import type { Product } from "../../types/Product";

type ProductFormMode = "create" | "edit";

export interface CreateProductData {
  name: string;
  category: string;
  quantity: number;
  dimensions: {
    length: number;
    breadth: number;
    height: number;
    unit: "mm";
  };
  status?: Product["status"];
}
interface ProductFormProps {
  mode: ProductFormMode;
  selectedProduct?: Product;
  onCancel: () => void;
  onSave: (product: CreateProductData) => void;
}

function ProductForm({
  mode,
  selectedProduct,
  onCancel,
  onSave
}: ProductFormProps) {
  const [name, setName] = useState(selectedProduct?.name ?? "");
  const [category, setCategory] = useState(selectedProduct?.category ?? "");

  const [quantity, setQuantity] = useState(
    selectedProduct ? String(selectedProduct.quantity) : "",
  );

  const [length, setLength] = useState(
    selectedProduct ? String(selectedProduct.dimensions.length) : "",
  );

  const [breadth, setBreadth] = useState(
    selectedProduct ? String(selectedProduct.dimensions.breadth) : "",
  );

  const [height, setHeight] = useState(
    selectedProduct ? String(selectedProduct.dimensions.height) : "",
  );

  const [status, setStatus] = useState<Product["status"]>(
    selectedProduct?.status ?? "Draft",
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const isInactive = mode === "edit" && status === "Inactive";

  function validateForm(): boolean {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Product name is required.";
    }

    if (!category) {
      newErrors.category = "Please select a category.";
    }

    const quantityValue = Number(quantity);

    if (
      !quantity.trim() ||
      !Number.isInteger(quantityValue) ||
      quantityValue <= 0
    ) {
      newErrors.quantity = "Enter a valid positive whole number.";
    }

    const dimensions = [
      { key: "length", value: length, label: "Length" },
      { key: "breadth", value: breadth, label: "Breadth" },
      { key: "height", value: height, label: "Height" },
    ];

    dimensions.forEach(({ key, value, label }) => {
      const numberValue = Number(value);

      if (!value.trim() || !Number.isFinite(numberValue) || numberValue <= 0) {
        newErrors[key] = `${label} must be greater than zero.`;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSave() {
    if (!validateForm()) {
      return;
    }

    const productData: CreateProductData = {
      name: name.trim(),
      category,
      quantity: Number(quantity),
      dimensions: {
        length: Number(length),
        breadth: Number(breadth),
        height: Number(height),
        unit: "mm",
      },
      ...(mode === "edit" && { status }),
    };

    onSave(productData);
  }

  return (
    <form
      className="product-form"
      onSubmit={(e) => {
        e.preventDefault();
        handleSave();
      }}
    >
      <div className="product-form-header">
        <div>
          <h2>
            {mode === "create" ? "Create New Product" : "Edit Product(s)"}
          </h2>
          <p>
            {mode === "create"
              ? "Enter the details to create a new product."
              : "Update the product information."}
          </p>
        </div>
        {mode === "edit" && selectedProduct && (
          <button
            type="button"
            className={
              status === "Inactive" ? "activate-button" : "deactivate-button"
            }
            onClick={() =>
              setStatus(status === "Inactive" ? "Draft" : "Inactive")
            }
          >
            {status === "Inactive" ? "Activate" : "Deactivate"}
          </button>
        )}
      </div>
      {mode === "edit" && selectedProduct && (
        <div className="product-readonly-info">
          <div className="readonly-field">
            <span className="readonly-label">Product Number</span>
            <span className="readonly-value">
              {selectedProduct.productNumber}
            </span>
          </div>

          <div className="readonly-field">
            <span className="readonly-label">Status</span>
            <span
              className={`product-status ${selectedProduct.status.toLowerCase()}`}
            >
              {status}
            </span>
          </div>
        </div>
      )}
      <div className="product-form-body">
        {/* Basic Information */}
        <section className="product-form-section">
          <h3>Basic Information</h3>

          <div className="product-basic-fields">
            <div className="form-field">
              <label htmlFor="productName">
                Product Name <span className="required-mark">*</span>
              </label>
              <input
                id="productName"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    name: "",
                  }));
                }}
                placeholder="Enter product name"
                aria-invalid={Boolean(errors.name)}
                disabled={isInactive}
              />
              {errors.name && (
                <span className="field-error">{errors.name}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="category">
                Category <span className="required-mark">*</span>
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    category: "",
                  }));
                }}
                aria-invalid={Boolean(errors.category)}
                disabled={isInactive}
              >
                <option value="">Select category</option>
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
            <div className="form-field">
              <label htmlFor="quantity">
                Quantity <span className="required-mark">*</span>
              </label>
              <input
                id="quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    quantity: "",
                  }));
                }}
                placeholder="Enter quantity"
                aria-invalid={Boolean(errors.quantity)}
                disabled={isInactive}
              />
              {errors.quantity && (
                <span className="field-error">{errors.quantity}</span>
              )}
            </div>

            {[
              {
                id: "length",
                label: "Length",
                value: length,
                setter: setLength,
              },
              {
                id: "breadth",
                label: "Breadth",
                value: breadth,
                setter: setBreadth,
              },
              {
                id: "height",
                label: "Height",
                value: height,
                setter: setHeight,
              },
            ].map((dimension) => (
              <div className="form-field" key={dimension.id}>
                <label htmlFor={dimension.id}>
                  {dimension.label} (mm){" "}
                  <span className="required-mark">*</span>
                </label>
                <input
                  id={dimension.id}
                  type="number"
                  min="0.01"
                  step="any"
                  value={dimension.value}
                  onChange={(e) => {
                    dimension.setter(e.target.value);
                    setErrors((previous) => ({
                      ...previous,
                      [dimension.id]: "",
                    }));
                  }}
                  placeholder="Enter mm"
                  aria-invalid={Boolean(errors[dimension.id])}
                  disabled={isInactive}
                />
                {errors[dimension.id] && (
                  <span className="field-error">{errors[dimension.id]}</span>
                )}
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
          {mode === "edit" ? "Save Changes" : "Save Product"}
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
