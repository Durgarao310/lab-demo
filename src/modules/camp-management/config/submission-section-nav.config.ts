import { attachSectionSlugs } from "@/modules/camp-management/config/submission-section-routes.config"
import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"

export function buildSubmissionSectionNav(): SubmissionSectionNavItem[] {
  return attachSectionSlugs([
    {
      id: "camp-details",
      title: "Camp Details",
      children: [{ id: "camp-details-camp", title: "Camp Core" }],
    },
    {
      id: "accommodation",
      title: "Accommodation",
      children: [
        { id: "accommodation-blocks", title: "Blocks" },
        { id: "accommodation-rooms", title: "Rooms" },
      ],
    },
    {
      id: "boards",
      title: "Boards",
      children: [{ id: "boards-boards", title: "Boards" }],
    },
    {
      id: "sanitation",
      title: "Sanitation",
      children: [
        { id: "sanitation-toilets", title: "Toilets" },
        { id: "sanitation-bathrooms", title: "Bathrooms" },
        { id: "sanitation-washing", title: "Washing Areas" },
      ],
    },
    {
      id: "food",
      title: "Food Facilities",
      children: [
        { id: "food-cooking", title: "Cooking" },
        { id: "food-dining", title: "Dining" },
      ],
    },
    {
      id: "safety",
      title: "Safety",
      children: [
        { id: "safety-fire-points", title: "Fire Points" },
        { id: "safety-assembly-points", title: "Assembly Points" },
        { id: "safety-alert-system", title: "Alert System" },
        { id: "safety-fencing", title: "Fencing" },
      ],
    },
    {
      id: "utilities",
      title: "Utilities",
      children: [
        { id: "utilities-ro-plant", title: "RO Plant" },
        { id: "utilities-stp", title: "STP" },
        { id: "utilities-owc", title: "OWC" },
        { id: "utilities-generator", title: "Generator" },
      ],
    },
    {
      id: "medical",
      title: "Medical",
      children: [
        { id: "medical-room", title: "Medical Room" },
        { id: "medical-doctor", title: "Doctor" },
        { id: "medical-nurse", title: "Nurse" },
        { id: "medical-first-aider", title: "First Aider" },
        { id: "medical-ambulance", title: "Ambulance" },
      ],
    },
    {
      id: "security",
      title: "Security",
      children: [
        { id: "security-cctv", title: "CCTV" },
        { id: "security-room", title: "Security Room" },
      ],
    },
    {
      id: "other-facilities",
      title: "Other Facilities",
      children: [
        { id: "other-creche", title: "Creche" },
        { id: "other-pest-control", title: "Pest Control" },
      ],
    },
    {
      id: "waste",
      title: "Waste",
      children: [{ id: "waste-waste", title: "Waste Management" }],
    },
    {
      id: "muster-roll",
      title: "Muster Roll",
      children: [{ id: "muster-roll-records", title: "Muster Roll" }],
    },
  ])
}
