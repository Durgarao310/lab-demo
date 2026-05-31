import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export const BLOCK_EXTERIOR_PHOTO =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"

export const BLOCK_CORRIDOR_PHOTO =
  "https://images.unsplash.com/photo-1505843513577-59fab5e095c2?auto=format&fit=crop&w=800&q=80"

export const ROOM_INTERIOR_PHOTO =
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"

export const ROOM_BUNK_PHOTO =
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"

export const SANITATION_INTERIOR_PHOTO =
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"

export const SANITATION_EXTERIOR_PHOTO =
  "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=800&q=80"

export const FOOD_KITCHEN_PHOTO =
  "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"

export const FOOD_DINING_PHOTO =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80"

export const SAFETY_FIRE_PHOTO =
  "https://images.unsplash.com/photo-1581092918056-0c4c3acd3782?auto=format&fit=crop&w=800&q=80"

export const SAFETY_ASSEMBLY_PHOTO =
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"

export const SAFETY_FENCING_PHOTO =
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"

export const UTILITY_PLANT_PHOTO =
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80"

export const UTILITY_GENERATOR_PHOTO =
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"

export const BOARD_PHOTO =
  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80"

export const MEDICAL_ROOM_PHOTO =
  "https://images.unsplash.com/photo-1519494021066-9a5f8a0b0b0b?auto=format&fit=crop&w=800&q=80"

export const MEDICAL_STAFF_PHOTO =
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80"

export const MEDICAL_AMBULANCE_PHOTO =
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"

export const SECURITY_CCTV_PHOTO =
  "https://images.unsplash.com/photo-1557597774-747d85977877?auto=format&fit=crop&w=800&q=80"

export const CRECHE_PHOTO =
  "https://images.unsplash.com/photo-1503454537845-455bbef9ef86?auto=format&fit=crop&w=800&q=80"

export const WASTE_BIN_PHOTO =
  "https://images.unsplash.com/photo-1532996122724-e3c354a0b782?auto=format&fit=crop&w=800&q=80"

export const MUSTER_ROLL_PHOTO =
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"

export const CAMP_AERIAL_PHOTO =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"

export function submissionImages(
  prefix: string,
  urls: string[],
  altPrefix: string,
): SubmissionImage[] {
  return urls.map((url, index) => ({
    id: `${prefix}-${index + 1}`,
    url,
    alt: `${altPrefix} photo ${index + 1}`,
  }))
}
