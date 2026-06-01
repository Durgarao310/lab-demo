import { ChevronRightIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { findParentSectionIdFromSlug } from "@/modules/camp-management/config/submission-section-routes.config"
import { getSubmissionSectionIcon } from "@/modules/camp-management/config/submission-section-icons.config"
import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"
import { useCampRoutes } from "@/providers/camp-routes-provider"
import { cn } from "@/lib/utils"

export type SubmissionSectionNavProps = {
  items: SubmissionSectionNavItem[]
  activeSectionSlug: string
  campId: string
  submissionId: string
  submissionLabel: string
}

export function SubmissionSectionNav({
  items,
  activeSectionSlug,
  campId,
  submissionId,
  submissionLabel,
}: SubmissionSectionNavProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { submissionDetailsSectionPath } = useCampRoutes()
  const navRef = useRef<HTMLElement>(null)
  const activeItemRef = useRef<HTMLAnchorElement>(null)

  const expandedParentId =
    findParentSectionIdFromSlug(items, activeSectionSlug) ?? ""

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      activeItemRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [activeSectionSlug, expandedParentId])

  function navigateToParent(parentId: string) {
    const parent = items.find((item) => item.id === parentId)
    const firstChild = parent?.children?.find(
      (child) => !child.disabled && child.slug,
    )
    if (firstChild?.slug) {
      navigate(submissionDetailsSectionPath(campId, submissionId, firstChild.slug), {
        state: location.state,
      })
    }
  }

  return (
    <aside className="flex max-h-[calc(100vh-8rem)] flex-col rounded-xl border bg-card shadow-sm">
      <div className="shrink-0 border-b px-4 py-4">
        <h3 className="text-sm font-semibold">{submissionLabel}</h3>
        <p className="mt-1 text-xs text-muted-foreground">Section navigation</p>
      </div>

      <nav ref={navRef} className="min-h-0 flex-1 overflow-y-auto p-2">
        <Accordion
          type="single"
          collapsible={false}
          value={expandedParentId}
          onValueChange={(parentId) => {
            if (parentId && parentId !== expandedParentId) {
              navigateToParent(parentId)
            }
          }}
          className="space-y-0.5"
        >
          {items.map((item) => {
            if (!item.children?.length && item.slug) {
              const isActive = item.slug === activeSectionSlug
              const href = submissionDetailsSectionPath(campId, submissionId, item.slug)
              const SectionIcon = getSubmissionSectionIcon(item.id)

              return (
                <Link
                  key={item.id}
                  ref={isActive ? activeItemRef : undefined}
                  to={href}
                  state={location.state}
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={item.disabled}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium no-underline transition-colors",
                    item.disabled && "pointer-events-none cursor-not-allowed opacity-50",
                    isActive
                      ? "border border-primary/20 bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault()
                    }
                  }}
                >
                  <SectionIcon className="size-4 shrink-0" />
                  <span className="truncate">{item.title}</span>
                  {item.disabled ? (
                    <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                      Soon
                    </span>
                  ) : null}
                </Link>
              )
            }

            const hasActiveChild = item.children?.some(
              (child) => child.slug === activeSectionSlug,
            )
            const ParentIcon = getSubmissionSectionIcon(item.id)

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
                    <ParentIcon className="size-4 shrink-0 text-muted-foreground" />
                    <span className="truncate">{item.title}</span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-1 pt-0 [&_a]:no-underline">
                  <ul className="ml-3 space-y-0.5 border-l border-border/60 pl-2">
                    {item.children?.map((child) => {
                      if (!child.slug) {
                        return null
                      }

                      const isActive = child.slug === activeSectionSlug
                      const href = submissionDetailsSectionPath(
                        campId,
                        submissionId,
                        child.slug,
                      )
                      const ChildIcon = getSubmissionSectionIcon(child.id)

                      return (
                        <li key={child.id}>
                          <Link
                            ref={isActive ? activeItemRef : undefined}
                            to={href}
                            state={location.state}
                            aria-current={isActive ? "page" : undefined}
                            aria-disabled={child.disabled}
                            className={cn(
                              "flex w-full items-center gap-2 rounded-md py-1.5 pl-3 pr-2 text-left text-sm no-underline transition-colors",
                              child.disabled &&
                                "pointer-events-none cursor-not-allowed opacity-50",
                              isActive
                                ? "border border-primary/20 bg-primary/10 font-medium text-primary shadow-sm"
                                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                            )}
                            onClick={(event) => {
                              if (child.disabled) {
                                event.preventDefault()
                              }
                            }}
                          >
                            <ChildIcon className="size-3.5 shrink-0" />
                            <span className="truncate">{child.title}</span>
                            {child.disabled ? (
                              <span className="ml-auto shrink-0 text-[10px] text-muted-foreground">
                                Soon
                              </span>
                            ) : null}
                          </Link>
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
