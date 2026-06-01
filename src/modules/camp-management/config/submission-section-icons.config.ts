import type { LucideIcon } from "lucide-react"
import {
  BedDoubleIcon,
  Building2Icon,
  ClipboardListIcon,
  DropletsIcon,
  FlameIcon,
  HeartPulseIcon,
  LayoutGridIcon,
  ShieldIcon,
  SignpostIcon,
  SparklesIcon,
  StethoscopeIcon,
  Trash2Icon,
  UtensilsIcon,
  VideoIcon,
  WrenchIcon,
} from "lucide-react"

const SECTION_ICON_BY_ID: Record<string, LucideIcon> = {
  "camp-details-camp": Building2Icon,
  accommodation: BedDoubleIcon,
  "accommodation-blocks": LayoutGridIcon,
  "accommodation-rooms": BedDoubleIcon,
  boards: SignpostIcon,
  sanitation: DropletsIcon,
  "sanitation-toilets": DropletsIcon,
  "sanitation-bathrooms": DropletsIcon,
  "sanitation-washing": DropletsIcon,
  food: UtensilsIcon,
  "food-cooking": UtensilsIcon,
  "food-dining": UtensilsIcon,
  safety: ShieldIcon,
  "safety-fire-points": FlameIcon,
  "safety-assembly-points": ShieldIcon,
  "safety-alert-system": ShieldIcon,
  "safety-fencing": ShieldIcon,
  utilities: WrenchIcon,
  medical: StethoscopeIcon,
  security: VideoIcon,
  "security-cctv": VideoIcon,
  "security-room": ShieldIcon,
  "other-facilities": SparklesIcon,
  waste: Trash2Icon,
  "waste-waste": Trash2Icon,
  "muster-roll": ClipboardListIcon,
  "muster-roll-records": ClipboardListIcon,
}

export function getSubmissionSectionIcon(sectionId: string): LucideIcon {
  return SECTION_ICON_BY_ID[sectionId] ?? HeartPulseIcon
}
