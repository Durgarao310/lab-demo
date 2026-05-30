import type { DialogHeight, DialogSize } from "./types"

export const DIALOG_SIZE_CLASSES: Record<DialogSize, string> = {
  xs: "max-w-[calc(100%-2rem)] sm:max-w-md",
  sm: "max-w-[calc(100%-2rem)] sm:max-w-lg",
  md: "max-w-[calc(100%-2rem)] sm:max-w-xl",
  lg: "max-w-[calc(100%-2rem)] sm:max-w-2xl",
  xl: "max-w-[calc(100%-2rem)] sm:max-w-4xl",
  "2xl": "max-w-[calc(100%-2rem)] sm:max-w-5xl",
  "3xl": "max-w-[calc(100%-2rem)] sm:max-w-6xl",
  "4xl": "max-w-[calc(100%-2rem)] sm:max-w-7xl",
  full: "max-w-[95vw]",
}

export const DIALOG_HEIGHT_CLASSES: Record<DialogHeight, string> = {
  auto: "max-h-[calc(100vh-2rem)]",
  sm: "h-[min(400px,calc(100vh-2rem))]",
  md: "h-[min(500px,calc(100vh-2rem))]",
  lg: "h-[min(650px,calc(100vh-2rem))]",
  xl: "h-[min(800px,calc(100vh-2rem))]",
  full: "h-[min(90vh,calc(100vh-2rem))]",
}

export function getDialogSizeClass(size: DialogSize = "md"): string {
  return DIALOG_SIZE_CLASSES[size]
}

export function getDialogHeightClass(height: DialogHeight = "auto"): string {
  return DIALOG_HEIGHT_CLASSES[height]
}
