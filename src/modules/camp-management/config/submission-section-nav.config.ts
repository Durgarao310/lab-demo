import { attachSectionSlugs } from "@/modules/camp-management/config/submission-section-routes.config"
import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"

export function buildSubmissionSectionNav(): SubmissionSectionNavItem[] {
  return attachSectionSlugs([
    {
      id: "camp-details-camp",
      title: "Camp Details",
      slug: "camp-details",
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
      slug: "boards",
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
      slug: "utilities",
    },
    {
      id: "medical",
      title: "Medical",
      slug: "medical",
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
      slug: "other-facilities",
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
