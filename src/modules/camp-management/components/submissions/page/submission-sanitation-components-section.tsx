import { SubmissionAvailabilityComponentCard } from "@/modules/camp-management/components/submissions/page/submission-availability-component-card"
import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"

export function SubmissionSanitationComponentsSection({
  title,
  fields,
  components,
  extraFieldsByKey,
}: {
  title: string
  fields: readonly { key: string; label: string; schemaEntity: string }[]
  components: Record<
    string,
    SubmissionAvailabilityComponent | SubmissionAvailabilityComponentWithCount
  >
  extraFieldsByKey?: Record<string, { label: string; value: string }[]>
}) {
  return (
    <section className="space-y-2">
      <h4 className="text-sm font-semibold">{title}</h4>
      <div className="grid gap-2 lg:grid-cols-2">
        {fields.map(({ key, label }) => (
          <SubmissionAvailabilityComponentCard
            key={key}
            title={label}
            component={components[key]}
            extraFields={extraFieldsByKey?.[key]}
          />
        ))}
      </div>
    </section>
  )
}
