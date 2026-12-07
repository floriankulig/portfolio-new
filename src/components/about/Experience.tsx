import { AboutSection } from "./AboutSection";
import { Entries, Entry } from "./Entry";

export const Experience = () => (
  <AboutSection label="Experience">
    <Entries>
      <Entry
        title="Research Engineer, Humanoid RoboCup Team — FC Isar Robotics"
        meta="Nov 2026 — Today"
      >
        <p>
          I work on 3D vision in the world-modelling team of TUM&apos;s humanoid
          RoboCup team. We&apos;re building a{" "}
          <b>label-efficient vision pipeline</b> that turns mostly unlabeled
          data into training signal through{" "}
          <b>auto-labeling and distillation</b>, and architectures that leverage
          the structure of the soccer field for perception and localization.
        </p>
      </Entry>
      <Entry
        title="Student Research Engineer, Automated Driving — BMW"
        meta="Oct 2026 — Today"
      >
        <p>
          I research{" "}
          <b>end-to-end deep learning for 3D perception and trajectory planning</b>,
          with a focus on closed-loop simulation. I build{" "}
          <b>high-throughput C++ simulation pipelines</b> that rerun recorded
          driving data through different versions of the driving stack.
        </p>
      </Entry>
      <Entry title="Software Engineer — Capgemini" meta="Oct 2025 — Sep 2026">
        <p>
          I <b>led a team of eight engineers</b> on an EU-wide VAT-fraud
          detection platform for the public sector, built its first testing
          infrastructure and led the migration off its legacy stack. I also
          built <b>MLOps tooling</b> for a sovereign AI platform.
        </p>
      </Entry>
      <Entry
        title="Software Engineer, Dual Student — Capgemini"
        meta="Sep 2022 — Sep 2025"
      >
        <p>
          I worked as a software engineer in automotive, manufacturing, defense
          and SaaS. I <b>led 6 developers</b> shipping a real-time monitoring
          dashboard to production in <b>5 months</b>.
        </p>
      </Entry>
      <Entry
        title="Quantitative Analyst Intern — AlleAktien"
        meta="Apr 2022 — Sep 2022"
      >
        <p>
          I did quantitative analysis for <b>11,000+ investor clients</b> and
          built <b>Python ETL pipelines</b> for automated financial data
          processing.
        </p>
      </Entry>
    </Entries>
  </AboutSection>
);
