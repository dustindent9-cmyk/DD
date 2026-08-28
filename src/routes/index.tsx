import { createFileRoute } from "@tanstack/react-router";
import { JarvisShell } from "@/components/jarvis/shell";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <JarvisShell />;
}
