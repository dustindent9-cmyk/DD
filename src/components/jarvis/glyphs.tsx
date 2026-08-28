import {
  Calculator,
  Calendar,
  Camera,
  Clock,
  Folder,
  Globe,
  Image,
  Mail,
  Map,
  MessageSquare,
  Phone,
  Radio,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Store,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { APP_ICON } from "@/lib/jarvis/dock";

const MAP: Record<string, LucideIcon> = {
  sliders: SlidersHorizontal,
  image: Image,
  calendar: Calendar,
  map: Map,
  folder: Folder,
  clock: Clock,
  users: Users,
  store: Store,
  mail: Mail,
  sticky: StickyNote,
  calc: Calculator,
  radio: Radio,
  phone: Phone,
  message: MessageSquare,
  globe: Globe,
  camera: Camera,
  spark: Sparkles,
};

export function AppGlyph({ name, className }: { name: string; className?: string }) {
  const key = APP_ICON[name] ?? "globe";
  const Icon = MAP[key] ?? Globe;
  return <Icon className={className ?? "size-4"} strokeWidth={1.6} aria-hidden />;
}
