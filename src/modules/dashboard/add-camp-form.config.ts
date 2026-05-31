import { z } from "zod"
import { CAMP_STATUSES } from "@/types/camp"
import type { OrganizationOption } from "@/modules/camp/data/organizations"
import { toSelectOptions } from "@/modules/camp/data/organizations"
import { defineFormConfig } from "@/platform/form/types"

const areaUnitValues = ["sqft", "sqm", "acre", "hectare"] as const

const geoPointSchema = z.object({
  lat: z.coerce
    .number({ message: "Latitude is required" })
    .min(-90, "Invalid latitude")
    .max(90, "Invalid latitude"),
  lng: z.coerce
    .number({ message: "Longitude is required" })
    .min(-180, "Invalid longitude")
    .max(180, "Invalid longitude"),
})

const borderItemSchema = z.object({
  direction: z.enum(["north", "south", "east", "west"], {
    message: "Direction is required",
  }),
  description: z.string().min(1, "Border description is required"),
})

const landmarkItemSchema = z.object({
  name: z.string().min(1, "Landmark name is required"),
  description: z.string().optional(),
})

export const addCampFormSchema = z.object({
  name: z.string().min(1, "Camp name is required"),
  code: z.string().optional(),
  zone: z.string().min(1, "Zone is required"),
  village: z.string().min(1, "Village is required"),
  location: geoPointSchema,
  contractor: z.string().min(1, "Contractor is required"),
  pmc: z.array(z.string()).min(1, "Select at least one PMC"),
  pgmc: z.array(z.string()).min(1, "Select at least one PGMC"),
  contactPerson: z.object({
    name: z.string().min(1, "Contact name is required"),
    mobileNumber: z
      .string()
      .min(10, "Enter a valid mobile number")
      .max(15, "Enter a valid mobile number"),
    email: z.string().email("Enter a valid email").optional().or(z.literal("")),
    designation: z.string().optional(),
  }),
  isAuthorised: z.boolean(),
  documentURL: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  area: z.object({
    totalAreaSqFt: z.coerce.number().min(1, "Total area is required").optional(),
    length: z.coerce.number().min(1).optional(),
    width: z.coerce.number().min(1).optional(),
    unit: z.enum(areaUnitValues).optional(),
  }),
  borders: z.array(borderItemSchema).min(1, "Add at least one border"),
  landmarks: z.array(landmarkItemSchema).min(1, "Add at least one landmark"),
  status: z.enum(CAMP_STATUSES, { message: "Status is required" }),
})

export type AddCampFormValues = z.infer<typeof addCampFormSchema>

const statusOptions = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Under construction", value: "under_construction" },
]

const areaUnitOptions = [
  { label: "Sq. ft", value: "sqft" },
  { label: "Sq. m", value: "sqm" },
  { label: "Acre", value: "acre" },
  { label: "Hectare", value: "hectare" },
]

export type AddCampOrganizationOptions = {
  contractors: OrganizationOption[]
  pmcs: OrganizationOption[]
  pgmcs: OrganizationOption[]
}

export function createAddCampFormConfig({
  contractors,
  pmcs,
  pgmcs,
}: AddCampOrganizationOptions) {
  return defineFormConfig<AddCampFormValues>({
  id: "add-camp-form",
  schema: addCampFormSchema,
  submitLabel: "Add camp",
  submittingLabel: "Adding camp...",
  defaultValues: {
    name: "",
    code: "",
    zone: "",
    village: "",
    location: { lat: undefined as unknown as number, lng: undefined as unknown as number },
    contractor: "",
    pmc: [],
    pgmc: [],
    contactPerson: {
      name: "",
      mobileNumber: "",
      email: "",
      designation: "",
    },
    isAuthorised: false,
    documentURL: "",
    area: {
      unit: "sqft",
    },
    borders: [],
    landmarks: [],
    status: "under_construction",
  },
  sections: [
    {
      id: "identity",
      title: "Camp identity",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "name",
          label: "Camp name",
          required: true,
          placeholder: "Ring Road North Camp",
          className: "md:col-span-2",
        },
        {
          type: "input",
          name: "code",
          label: "Camp code",
          placeholder: "CAMP-RR-003",
        },
        {
          type: "select",
          name: "status",
          label: "Status",
          required: true,
          options: statusOptions,
        },
        {
          type: "checkbox",
          name: "isAuthorised",
          label: "Authorised camp",
          className: "md:col-span-2",
        },
      ],
    },
    {
      id: "location",
      title: "Location",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "zone",
          label: "Zone",
          required: true,
          placeholder: "Zone A",
        },
        {
          type: "input",
          name: "village",
          label: "Village",
          required: true,
          placeholder: "Mangalagiri",
        },
        {
          type: "geoMapPicker",
          name: "location",
          label: "Camp location",
          required: true,
          className: "md:col-span-2",
        },
      ],
    },
    {
      id: "organizations",
      title: "Organizations",
      columns: 2,
      fields: [
        {
          type: "select",
          name: "contractor",
          label: "Contractor",
          required: true,
          loadOptions: async () => toSelectOptions(contractors),
        },
        {
          type: "multiSelect",
          name: "pmc",
          label: "PMC",
          required: true,
          options: toSelectOptions(pmcs),
          className: "md:col-span-2",
        },
        {
          type: "multiSelect",
          name: "pgmc",
          label: "PGMC",
          required: true,
          options: toSelectOptions(pgmcs),
          className: "md:col-span-2",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact person",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "contactPerson.name",
          label: "Name",
          required: true,
          placeholder: "Ravi Kumar",
        },
        {
          type: "input",
          name: "contactPerson.mobileNumber",
          label: "Mobile number",
          required: true,
          placeholder: "9876543210",
        },
        {
          type: "input",
          name: "contactPerson.email",
          label: "Email",
          inputType: "email",
          placeholder: "name@company.com",
        },
        {
          type: "input",
          name: "contactPerson.designation",
          label: "Designation",
          placeholder: "Site In-charge",
        },
      ],
    },
    {
      id: "area",
      title: "Area",
      columns: 2,
      fields: [
        {
          type: "input",
          name: "area.totalAreaSqFt",
          label: "Total area (sq. ft)",
          inputType: "number",
          placeholder: "45000",
        },
        {
          type: "select",
          name: "area.unit",
          label: "Unit",
          options: areaUnitOptions,
        },
        {
          type: "input",
          name: "area.length",
          label: "Length",
          inputType: "number",
          placeholder: "300",
        },
        {
          type: "input",
          name: "area.width",
          label: "Width",
          inputType: "number",
          placeholder: "150",
        },
        {
          type: "input",
          name: "documentURL",
          label: "Document URL",
          placeholder: "https://example.com/docs/camp.pdf",
          className: "md:col-span-2",
        },
      ],
    },
    {
      id: "borders",
      title: "Borders",
      description: "Add border sides with direction and description.",
      columns: 1,
      fields: [
        {
          type: "bordersList",
          name: "borders",
          label: "Borders",
          required: true,
        },
      ],
    },
    {
      id: "landmarks",
      title: "Landmarks",
      description: "Add nearby landmarks as text entries.",
      columns: 1,
      fields: [
        {
          type: "landmarksList",
          name: "landmarks",
          label: "Landmarks",
          required: true,
        },
      ],
    },
  ],
  })
}
