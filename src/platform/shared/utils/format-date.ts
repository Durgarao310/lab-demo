import { format, isValid, parseISO } from "date-fns"

export function formatDisplayDate(
  value: Date | string | null | undefined,
  pattern = "PPP",
): string {
  if (!value) {
    return ""
  }

  const date = value instanceof Date ? value : parseISO(value)
  return isValid(date) ? format(date, pattern) : ""
}

export function formatDisplayDateTime(
  value: Date | string | null | undefined,
  pattern = "dd MMM yyyy hh:mm a",
): string {
  if (!value) {
    return ""
  }

  const date = value instanceof Date ? value : parseISO(value)
  return isValid(date) ? format(date, pattern) : ""
}
