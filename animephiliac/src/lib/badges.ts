import type { BadgeVariant } from "@/components/ui/Badge";
import type { PublicationStatus } from "@/data/research";

export const publicationStatusVariant: Record<PublicationStatus, BadgeVariant> = {
  published: "completed",
  preprint: "prototype",
  submitted: "experimental",
  "in-progress": "in-progress",
  independent: "personal",
};