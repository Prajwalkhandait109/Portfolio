import type { Lab, LabId } from "@/content/types";
import { LAB_ANCHOR } from "@/content/work";
import { QueueLab } from "./queue-lab";
import { StorageLab } from "./storage-lab";
import { TrackingLab } from "./tracking-lab";

const LABS: Record<LabId, () => React.ReactNode> = {
  queue: QueueLab,
  storage: StorageLab,
  tracking: TrackingLab,
};

/** A small working model of a case study's main trade-off. */
export function LabSection({ lab }: { lab: Lab }) {
  const Simulation = LABS[lab.id];
  return (
    <section id={LAB_ANCHOR} aria-labelledby={`${LAB_ANCHOR}-heading`} className="lab">
      {/* Without JavaScript the first result still shows; hide the controls that would do nothing. */}
      <noscript>
        <style>{".lab-interactive{display:none!important}"}</style>
      </noscript>
      <div className="lab-intro">
        <p className="caption">Try it</p>
        <h2 id={`${LAB_ANCHOR}-heading`}>{lab.heading}</h2>
        <p>{lab.intro}</p>
      </div>
      <Simulation />
      <p className="lab-assumptions">
        <strong>Simplified model.</strong> {lab.assumptions}
      </p>
    </section>
  );
}
