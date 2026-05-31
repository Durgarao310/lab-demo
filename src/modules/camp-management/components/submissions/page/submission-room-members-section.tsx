import type { ReactNode } from "react"
import { ExternalLinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SubmissionRoomMemberRow } from "@/modules/camp-management/types/submission-room-members"

export function SubmissionRoomMembersSection({
  action,
  roomNo,
  members,
}: {
  action?: ReactNode
  roomNo: string
  members: SubmissionRoomMemberRow[]
}) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold">Room Members</h4>
          <p className="text-sm text-muted-foreground">
            {members.length} member{members.length === 1 ? "" : "s"} assigned to
            Room {roomNo}.
          </p>
        </div>
        {action}
      </div>

      {members.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
          No members recorded for this room.
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Origin</TableHead>
                <TableHead>Skill Level</TableHead>
                <TableHead className="w-24">Aadhaar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell>{member.gender}</TableCell>
                  <TableCell>{member.age}</TableCell>
                  <TableCell className="capitalize">{member.origin}</TableCell>
                  <TableCell className="capitalize">
                    {member.skillLevel.replace("-", " ")}
                  </TableCell>
                  <TableCell>
                    {member.aadhaarUrl ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`View Aadhaar for ${member.name}`}
                        onClick={() =>
                          window.open(member.aadhaarUrl, "_blank", "noopener,noreferrer")
                        }
                      >
                        <ExternalLinkIcon />
                      </Button>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </section>
  )
}
