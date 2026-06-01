import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export function SubmissionSubmittedImages({
  title = "Submitted Images",
  images,
  columns = 3,
}: {
  title?: string
  images: SubmissionImage[]
  columns?: 2 | 3 | 4
}) {
  if (images.length === 0) {
    return null
  }

  const gridClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 4
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-2 sm:grid-cols-3"

  return (
    <div>
      {title ? (
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {title}
        </p>
      ) : null}
      <div className={`grid gap-2 ${gridClass}`}>
        {images.map((image) => (
          <img
            key={image.id}
            src={image.url}
            alt={image.alt ?? title}
            className="aspect-[4/3] rounded-lg border object-cover"
          />
        ))}
      </div>
    </div>
  )
}

export function SubmissionImageThumbnails({
  images,
  max = 2,
}: {
  images: SubmissionImage[]
  max?: number
}) {
  if (images.length === 0) {
    return <span className="text-muted-foreground">—</span>
  }

  return (
    <div className="flex items-center gap-1">
      {images.slice(0, max).map((image) => (
        <img
          key={image.id}
          src={image.url}
          alt={image.alt ?? "Submitted photo"}
          className="size-8 rounded border object-cover"
        />
      ))}
      {images.length > max ? (
        <span className="text-xs text-muted-foreground">+{images.length - max}</span>
      ) : null}
    </div>
  )
}
