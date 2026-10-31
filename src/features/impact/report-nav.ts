import { ClipboardList, Accessibility, Globe, GraduationCap, Megaphone, Users, type LucideIcon } from "lucide-react";

export type AreaId = "membership" | "training" | "inclusion" | "workplan" | "advocacy" | "website";

export const AREAS: { id: AreaId; label: string; icon: LucideIcon }[] = [
  { id: "membership", label: "Membership", icon: Users },
  { id: "training", label: "Training", icon: GraduationCap },
  { id: "inclusion", label: "Inclusion", icon: Accessibility },
  { id: "workplan", label: "Workplan", icon: ClipboardList },
  { id: "advocacy", label: "Advocacy", icon: Megaphone },
  { id: "website", label: "Website", icon: Globe },
];
