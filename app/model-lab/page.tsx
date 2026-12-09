import type { Metadata } from "next";
import { ModelLab } from "@/features/burger-experience/components/model-lab";

export const metadata: Metadata = {
  title: "Model lab",
  robots: { index: false, follow: false },
};

export default function ModelLabPage() {
  return <ModelLab />;
}
