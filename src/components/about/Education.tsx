import { AboutSection } from "./AboutSection";
import { Entries, Entry } from "./Entry";

export const Education = () => (
  <AboutSection label="Education">
    <Entries>
      <Entry
        title="M.Sc. Robotics, Cognition, Intelligence"
        meta="Technical University of Munich · from Oct 2026"
      >
        <p>
          Focusing on ML, CV, high-performance deep-learning and autonomous
          systems. Deutschlandstipendium recipient.
        </p>
      </Entry>
      <Entry
        title="B.Sc. Computer Science"
        meta="DHBW Stuttgart · 10/2022 — 09/2025"
      >
        <p>
          Dual student program with Capgemini.
          <br />
          Research thesis with Bosch:
          &quot;Multimodal Deep Learning for Real-Time Predictive Braking&quot;.
        </p>
      </Entry>
    </Entries>
  </AboutSection>
);
