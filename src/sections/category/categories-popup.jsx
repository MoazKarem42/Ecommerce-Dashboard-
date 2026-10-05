import PropTypes from 'prop-types';
import CategoryCreateEditPopup from './category-create-edit-popup';
import CategoryDetailsPopup from './category-details-popup';
import SubCategoryCreateEditPopup from './sub-category-create-edit-popup';
import CategoryFilterPopup from './category-filter-popup';

export default function CategoriesPopups({
  modal,
  closeModal,
  defaultCategoryId,
  selectedCategoryFilter,
  onCategoryFilterChange,
  onClearCategoryFilter,
}) {
  if (!modal.type) return null;

  const commonProps = {
    open: true,
    data: modal.data,
    handleClose: closeModal,
  };

  switch (modal.type) {
    case 'create_category':
    case 'edit_category':
      return <CategoryCreateEditPopup {...commonProps} />;
    case 'details_category':
      return <CategoryDetailsPopup {...commonProps} />;
    case 'create_sub_category':
    case 'edit_sub_category':
      return (
        <SubCategoryCreateEditPopup
          {...commonProps}
          defaultCategoryId={defaultCategoryId}
        />
      );
    case 'filter':
      return (
        <CategoryFilterPopup
          {...commonProps}
          selectedCategory={selectedCategoryFilter}
          onFilterChange={onCategoryFilterChange}
          onClearFilter={onClearCategoryFilter}
        />
      );
    default:
      return null;
  }
}

CategoriesPopups.propTypes = {
  modal: PropTypes.object.isRequired,
  closeModal: PropTypes.func.isRequired,
  defaultCategoryId: PropTypes.string,
  selectedCategoryFilter: PropTypes.string,
  onCategoryFilterChange: PropTypes.func,
  onClearCategoryFilter: PropTypes.func,
};
