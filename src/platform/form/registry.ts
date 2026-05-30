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

export function registerFieldType(
  type: FieldType,
  controller: RegisteredFieldController,
): void {
  fieldRegistry.register(type, toRegistryComponent(controller))
}
