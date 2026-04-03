import { TerminalSimulator } from "@/components/simulator/terminal-simulator";
import { defaultScene } from "@/lib/scene-data";

export default function Home() {
  return <TerminalSimulator scene={defaultScene} />;
}
