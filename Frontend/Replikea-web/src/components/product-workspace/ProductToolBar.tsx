import { Search, FunnelX, Plus, Pencil } from "lucide-react";

interface ProductToolbarProps {
  onCreateClick: () => void;
  onEditClick: () => void;
  selectedCount: number;
}

function PageToolbar({ onCreateClick, onEditClick, selectedCount }: ProductToolbarProps) {
  return (
    <div className="product-toolbar">
      <div className="product-search-section">
        <div className="product-search">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search products by name or product number..."
          />
        </div>

        <div className="product-filters">
          <select defaultValue="">
            <option value="">All Categories</option>
            <option value="beds">Beds</option>
          </select>

          <select defaultValue="">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="inactive">Inactive</option>
          </select>

          <button type="button" className="clear-filters">
            <FunnelX size={14} />
            Clear filters
          </button>
        </div>
      </div>
      <div className="product-actions-section">
        <button type="button" className="edit-button" onClick={onEditClick} disabled={selectedCount === 0}>
          <Pencil size={16} />
          Edit
        </button>

        <button type="button" className="create-button" onClick={onCreateClick}>
          <Plus size={16} />
          Create
        </button>
      </div>
    </div>
  );
}

export default PageToolbar;
