import PropTypes from 'prop-types';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
} from 'src/components/table';

import SubCategoryTableRow from './sub-category-table-row';
import useSubCategoryList from 'src/hooks/categories/use-sub-category-list';

export default function SubCategoriesListView(props) {
  const { onEdit, onDelete } = props;

  const {
    t,
    TABLE_HEAD,
    dense,
    order,
    page,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    tableData,
    denseHeight,
    subCategoriesData,
    categoriesList,
    categoryMap,
    categoryFilter,
    onCategoryFilterChange,
  } = useSubCategoryList(props);

  return (
    <>
      {/* Category Filter dropdown */}
      <Stack direction="row" spacing={2} mb={3} alignItems="center">
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel>{t('sub_categories.filter_by_category') || 'Filter by Category'}</InputLabel>
          <Select
            value={categoryFilter || ''}
            label={t('sub_categories.filter_by_category') || 'Filter by Category'}
            onChange={(e) => onCategoryFilterChange(e.target.value)}
          >
            <MenuItem value="">
              <em>{t('sub_categories.all_categories') || 'All Categories'}</em>
            </MenuItem>
            {categoriesList.map((cat) => (
              <MenuItem key={cat._id || cat.id} value={cat._id || cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        <Scrollbar>
          <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 700 }}>
            <TableHeadCustom
              order={order}
              orderBy={orderBy}
              headLabel={TABLE_HEAD}
              rowCount={tableData.length}
              numSelected={selected.length}
              data={tableData}
            />

            <TableBody>
              {subCategoriesData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData.length > 0 &&
                    tableData.map((row) => (
                      <SubCategoryTableRow
                        key={row._id}
                        row={row}
                        categoryMap={categoryMap}
                        onEdit={onEdit}
                        onDelete={onDelete}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows height={denseHeight} emptyRows={emptyRows(tableData?.length < 1)} />

              {tableData?.length === 0 && !subCategoriesData?.isLoading && (
                <TableNoData notFound={tableData?.length < 1} title={t('sub_categories.not_found')} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {!subCategoriesData?.isLoading && tableData?.length > 0 && (
        <TablePaginationCustomV2
          count={paginationData?.count || tableData?.length}
          page={+page}
          rowsPerPage={rowsPerPage}
          onPageChange={onChangePage}
          onRowsPerPageChange={onChangeRowsPerPage}
        />
      )}
    </>
  );
}

SubCategoriesListView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  categoryFilter: PropTypes.string,
  onCategoryFilterChange: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};
