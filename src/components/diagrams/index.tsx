import type { DiagramId } from "@/content/types";
import { FaceFlowDiagram } from "./face-flow";
import { FaceScopeDiagram } from "./face-scope";
import { GatewayLineDiagram } from "./gateway-line";
import { GatewayTradeoffDiagram } from "./gateway-tradeoff";
import { RecorderFallbackDiagram } from "./recorder-fallback";
import { RecorderTimelineDiagram } from "./recorder-timeline";

export { FaceFlowDiagram };

/**
 * Renders the drawing a content file refers to by id. Used wherever a figure
 * sits in a narrow column, so the processing flow uses its stacked layout and
 * names the technology at each stage.
 */
export function DiagramById({ id }: { id: DiagramId }) {
  switch (id) {
    case "face-flow":
      return <FaceFlowDiagram detail="tools" layout="narrow" />;
    case "face-scope":
      return <FaceScopeDiagram />;
    case "recorder-timeline":
      return <RecorderTimelineDiagram />;
    case "recorder-fallback":
      return <RecorderFallbackDiagram />;
    case "gateway-line":
      return <GatewayLineDiagram />;
    case "gateway-tradeoff":
      return <GatewayTradeoffDiagram />;
  }
}
