import {
  Building2Icon,
  CalendarIcon,
  HashIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  TentIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"
import { ExternalLinkIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatDisplayDate } from "@/platform/shared/utils/format-date"
import {
  formatCampStatus,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"
import {
  formatGeoCoordinates,
  getGoogleMapsUrl,
} from "@/modules/camp/utils/format-geo-coordinates"
import { CampDetailsFooter } from "@/modules/camp-management/components/camp-details-footer"
import { CampDetailsInfoCard } from "@/modules/camp-management/components/camp-details-info-card"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsOverviewProps = {
  details: CampDetailsViewModel
}

export function CampDetailsOverview({ details }: CampDetailsOverviewProps) {
  const { camp, project, contractor, pmc, pgmc, profile, audit } = details
  const coordinates = formatGeoCoordinates(camp.location)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-3">
        <CampDetailsInfoCard
          className="xl:col-span-2"
          title="Camp Information"
          columns={2}
          fields={[
            {
              icon: TentIcon,
              label: "Camp Name",
              value: camp.name,
            },
            {
              icon: HashIcon,
              label: "Camp Code",
              value: camp.code ?? "—",
            },
            {
              icon: ShieldIcon,
              label: "Status",
              value: (
                <Badge variant={getCampStatusBadgeVariant(camp.status)}>
                  {formatCampStatus(camp.status)}
                </Badge>
              ),
            },
            {
              icon: CalendarIcon,
              label: "Established Date",
              value:
                formatDisplayDate(profile.establishedDate) ||
                formatDisplayDate(camp.createdAt) ||
                "—",
            },
            {
              icon: MapPinIcon,
              label: "Location",
              value: profile.fullAddress,
            },
            {
              icon: MapPinIcon,
              label: "Geo Coordinates",
              value: (
                <div className="flex flex-wrap items-center gap-2">
                  <span>{coordinates}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    aria-label="Open location on map"
                    onClick={() =>
                      window.open(
                        getGoogleMapsUrl(camp.location),
                        "_blank",
                        "noopener,noreferrer",
                      )
                    }
                  >
                    <ExternalLinkIcon />
                  </Button>
                </div>
              ),
            },
            {
              icon: UsersIcon,
              label: "Camp Capacity",
              value: `${profile.capacity.toLocaleString()} Workers`,
            },
            {
              icon: UsersIcon,
              label: "Current Occupancy",
              value: `${profile.currentOccupancy.toLocaleString()} Workers`,
            },
            {
              icon: TentIcon,
              label: "Description",
              value: profile.description,
              className: "col-span-2",
            },
          ]}
        />

        <div className="space-y-4">
          <CampDetailsInfoCard
            title="Project Information"
            fields={[
              {
                icon: Building2Icon,
                label: "Project Name",
                value: project.name,
              },
              {
                icon: HashIcon,
                label: "Project Code",
                value: project.code,
              },
              {
                icon: MapPinIcon,
                label: "Location",
                value: project.location,
                className: "col-span-2",
              },
            ]}
          />

          <CampDetailsInfoCard
            title="Contractor Information"
            fields={[
              {
                icon: Building2Icon,
                label: "Contractor Name",
                value: contractor.name,
              },
              {
                icon: UserIcon,
                label: "Contact Person",
                value: contractor.contactPerson,
              },
              {
                icon: PhoneIcon,
                label: "Phone Number",
                value: contractor.phone,
              },
              {
                icon: MailIcon,
                label: "Email Address",
                value: contractor.email,
              },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CampDetailsInfoCard
          title="PMC Information"
          fields={[
            {
              icon: Building2Icon,
              label: "PMC Name",
              value: pmc.name,
            },
            {
              icon: UserIcon,
              label: "Contact Person",
              value: pmc.contactPerson,
            },
            {
              icon: PhoneIcon,
              label: "Phone Number",
              value: pmc.phone,
            },
            {
              icon: MailIcon,
              label: "Email Address",
              value: pmc.email,
            },
          ]}
        />

        <CampDetailsInfoCard
          title="PGMC Information"
          fields={[
            {
              icon: Building2Icon,
              label: "PGMC Name",
              value: pgmc.name,
            },
            {
              icon: UserIcon,
              label: "Contact Person",
              value: pgmc.contactPerson,
            },
            {
              icon: PhoneIcon,
              label: "Phone Number",
              value: pgmc.phone,
            },
            {
              icon: MailIcon,
              label: "Email Address",
              value: pgmc.email,
            },
          ]}
        />
      </div>

      <CampDetailsFooter audit={audit} />
    </div>
  )
}
