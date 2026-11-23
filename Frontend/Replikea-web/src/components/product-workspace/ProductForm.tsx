import { useState } from "react";
import type { Product } from "../../types/Product";

type ProductFormMode = "create" | "edit";

interface ProductFormProps {
  mode: ProductFormMode;
  onCancel: () => void;
  onSave: (product: Omit<Product, "id">) => void;
}

function ProductForm({ mode, onCancel, onSave }: ProductFormProps) {
  const [productNumber, setProductNumber] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");

  function handleSave() {
    const newProduct = {
      productNumber: productNumber.trim(),
      name: name.trim(),
      category,
      status: status as Product["status"],
      updatedAt: "Today",
    };

    onSave(newProduct);
  }

  return (
    <form className="product-form"
        onSubmit={(e) => {
        e.preventDefault();
        handleSave();
      }}
    >
      <div className="product-form-header">
        <div>
          <h2>{mode === "create" ? "Create New Product" : "Edit Product"}</h2>
          <p>
            {mode === "create"
              ? "Enter the details to create a new product."
              : "Update the product information."}
          </p>
        </div>
      </div>

      <div className="product-form-body">
        <div className="form-field">
          <label htmlFor="productNumber">Product Number</label>
          <input
            required
            id="productNumber"
            type="text"
            value={productNumber}
            onChange={(e) => setProductNumber(e.target.value)}
            placeholder="e.g. BED-004"
          />
        </div>

        <div className="form-field">
          <label htmlFor="productName">Product Name</label>
          <input
            required
            id="productName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="category">Category</label>
          <select
            required
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>
            <option value="Beds">Beds</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            required
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Select State</option>
            <option value="Draft">Draft</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="product-form-footer">
        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="save-button">
          Save Product
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
