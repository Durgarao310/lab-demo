// Shared
export { createRegistry, toRegistryComponent } from "./shared/registry/create-registry"
export type {
  AsyncOption,
  Condition,
  OptionLoader,
  PlatformMode,
  ServerValidationErrors,
} from "./shared/types/common"
export { defineConfig } from "./shared/types/common"
export { evaluateCondition } from "./shared/utils/evaluate-condition"
export { useDebounce } from "./shared/hooks/use-debounce"

// Primitives (ShadCN wrappers)
export { FormFieldWrapper } from "./primitives/form-field"
export { FormInput } from "./primitives/form-input"
export { FormPasswordInput } from "./primitives/form-password-input"
export { FormTextarea } from "./primitives/form-textarea"
export { FormSelect } from "./primitives/form-select"
export { FormCheckbox } from "./primitives/form-checkbox"
export { FormRadioGroup } from "./primitives/form-radio-group"
export { FormDatePicker } from "./primitives/form-date-picker"
export { FormMultiSelect } from "./primitives/form-multi-select"
export { FormFileUpload } from "./primitives/form-file-upload"

// Form platform
export { FormBuilder, useFormBuilder } from "./form/form-builder"
export { fieldRegistry, registerFieldType } from "./form/registry"
export { defineFormConfig } from "./form/types"
export type {
  FieldConfig,
  FieldType,
  FormConfig,
  FormSectionConfig,
} from "./form/types"

// Table platform
export { DataTable } from "./table/data-table"
export { cellRegistry, registerCellType } from "./table/registry"
export { defineTableConfig } from "./table/types"
export type {
  BulkAction,
  ColumnConfig,
  DataTableConfig,
  RowAction,
  TableQueryParams,
  TableQueryResult,
} from "./table/types"
export { useDataTable } from "./table/hooks/use-data-table"

// Filter platform
export { FilterBuilder, useFilterBuilder } from "./filter/filter-builder"
export { filterRegistry, registerFilterType } from "./filter/registry"
export { defineFilterConfig } from "./filter/types"
export type {
  FilterConfig,
  FilterBuilderConfig,
  FilterType,
} from "./filter/types"

// Examples
export { PlatformDemoPage } from "./examples/platform-demo-page"
export { userFormConfig } from "./examples/user-form.config"
export { employeeTableConfig, mockEmployees } from "./examples/employee-table.config"
export { employeeFiltersConfig } from "./examples/employee-filters.config"
