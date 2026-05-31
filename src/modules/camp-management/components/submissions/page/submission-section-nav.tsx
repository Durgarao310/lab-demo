import { ChevronRightIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"
import { cn } from "@/lib/utils"

export type SubmissionSectionNavProps = {
  items: SubmissionSectionNavItem[]
  activeSectionId: string
  onSelectSection: (sectionId: string) => void
  submissionLabel: string
}

function findParentSectionId(
  items: SubmissionSectionNavItem[],
  leafId: string,
): string | undefined {
  for (const item of items) {
    if (item.children?.some((child) => child.id === leafId)) {
      return item.id
    }
  }
  return undefined
}

function resolveExpandedParentId(
  items: SubmissionSectionNavItem[],
  activeSectionId: string,
): string {
  return (
    findParentSectionId(items, activeSectionId) ?? items[0]?.id ?? ""
  )
}

export function SubmissionSectionNav({
  items,
  activeSectionId,
  onSelectSection,
  submissionLabel,
}: SubmissionSectionNavProps) {
  const navRef = useRef<HTMLElement>(null)
  const activeItemRef = useRef<HTMLButtonElement>(null)

  const [expandedParentId, setExpandedParentId] = useState(() =>
    resolveExpandedParentId(items, activeSectionId),
  )

  useEffect(() => {
    const parentId = findParentSectionId(items, activeSectionId)
    if (parentId) {
      setExpandedParentId(parentId)
    }
  }, [activeSectionId, items])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      activeItemRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [activeSectionId, expandedParentId])

  return (
    <aside className="flex max-h-[calc(100vh-8rem)] flex-col rounded-xl border bg-card shadow-sm">
      <div className="shrink-0 border-b px-4 py-4">
        <h3 className="text-sm font-semibold">{submissionLabel}</h3>
        <p className="mt-1 text-xs text-muted-foreground">Section navigation</p>
      </div>

      <nav ref={navRef} className="min-h-0 flex-1 overflow-y-auto p-2">
        <Accordion
          type="single"
          collapsible
          value={expandedParentId}
          onValueChange={(value) => setExpandedParentId(value)}
          className="space-y-0.5"
        >
          {items.map((item) => {
            const hasActiveChild = item.children?.some(
              (child) => child.id === activeSectionId,
            )

            return (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-none"
              >
                <AccordionTrigger
                  className={cn(
                    "rounded-lg px-2 py-2 text-sm font-medium hover:no-underline hover:bg-muted/60 [&>svg:last-child]:hidden",
                    hasActiveChild && "bg-muted/40 text-foreground",
                  )}
                >
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    <ChevronRightIcon
                      className={cn(
                        "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200",
                        expandedParentId === item.id && "rotate-90",
                      )}
                    />
                    <span className="truncate">{item.title}</span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-1 pt-0">
                  <ul className="ml-3 space-y-0.5 border-l border-border/60 pl-2">
                    {item.children?.map((child) => {
                      const isActive = child.id === activeSectionId

                      return (
                        <li key={child.id}>
                          <button
                            ref={isActive ? activeItemRef : undefined}
                            type="button"
                            disabled={child.disabled}
                            onClick={() => onSelectSection(child.id)}
                            className={cn(
                              "flex w-full items-center rounded-md py-1.5 pl-3 pr-2 text-left text-sm transition-colors",
                              child.disabled &&
                                "cursor-not-allowed opacity-50",
                              isActive
                                ? "bg-primary/10 font-medium text-primary"
                                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                            )}
                          >
                            <span className="truncate">{child.title}</span>
                            {child.disabled ? (
                              <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                                Soon
                              </span>
                            ) : null}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </nav>
    </aside>
  )
}
