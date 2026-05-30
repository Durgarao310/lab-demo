import type { ComponentType } from "react"
import type { FieldValues } from "react-hook-form"
import {
  createRegistry,
  toRegistryComponent,
} from "@/platform/shared/registry/create-registry"
import { CheckboxController } from "./controllers/checkbox-controller"
import { DateController } from "./controllers/date-controller"
import { FileUploadController } from "./controllers/file-upload-controller"
import { InputController } from "./controllers/input-controller"
import { MultiSelectController } from "./controllers/multi-select-controller"
import { PasswordController } from "./controllers/password-controller"
import { RadioController } from "./controllers/radio-controller"
import { SelectController } from "./controllers/select-controller"
import { TextareaController } from "./controllers/textarea-controller"
import { GeoMapPickerController } from "./controllers/geo-map-picker-controller"
import { BorderMapPickerController } from "./controllers/border-map-picker-controller"
import { LandmarkMapPickerController } from "./controllers/landmark-map-picker-controller"
import { BordersListController } from "./controllers/borders-list-controller"
import { LandmarksListController } from "./controllers/landmarks-list-controller"
import type { FieldConfig, FieldControllerProps, FieldType } from "./types"

export type RegisteredFieldController = ComponentType<
  FieldControllerProps<FieldValues> & { config: FieldConfig<FieldValues> }
>

export const fieldRegistry = createRegistry<FieldType>("FieldRegistry")

fieldRegistry.register("input", toRegistryComponent(InputController))
fieldRegistry.register("password", toRegistryComponent(PasswordController))
fieldRegistry.register("textarea", toRegistryComponent(TextareaController))
fieldRegistry.register("select", toRegistryComponent(SelectController))
fieldRegistry.register("checkbox", toRegistryComponent(CheckboxController))
fieldRegistry.register("radio", toRegistryComponent(RadioController))
fieldRegistry.register("date", toRegistryComponent(DateController))
fieldRegistry.register("multiSelect", toRegistryComponent(MultiSelectController))
fieldRegistry.register("fileUpload", toRegistryComponent(FileUploadController))
fieldRegistry.register("geoMapPicker", toRegistryComponent(GeoMapPickerController))
fieldRegistry.register("borderMapPicker", toRegistryComponent(BorderMapPickerController))
fieldRegistry.register("landmarkMapPicker", toRegistryComponent(LandmarkMapPickerController))
fieldRegistry.register("landmarksList", toRegistryComponent(LandmarksListController))
fieldRegistry.register("bordersList", toRegistryComponent(BordersListController))

export function registerFieldType(
  type: FieldType,
  controller: RegisteredFieldController,
): void {
  fieldRegistry.register(type, toRegistryComponent(controller))
}
