import { AboutSection } from "components/about/AboutSection";
import { Entries, Entry } from "components/about/Entry";
import { Reveal } from "components/Reveal";
import Head from "next/head";
import styled from "styled-components";

const Intro = styled.header`
  padding-block: clamp(2.5rem, 7vw, 5rem);

  h1 {
    font-size: clamp(2rem, 4.2vw, 3.25rem);
  }
  p {
    padding-top: 1.25rem;
    font-size: clamp(1rem, 1.5vw, 1.125rem);
    max-width: 58ch;
    text-wrap: pretty;
  }
`;

const AboutPage = () => (
  <>
    <Head>
      <title>About | Florian Kulig</title>
    </Head>
    <main className="main-col">
      <Intro>
        <h1>About</h1>
        <p>
          I&apos;m a full-time master&apos;s student in Robotics, Cognition,
          Intelligence at TU Munich, working on machine learning for machines
          that act in the physical world. Next to my studies I work on world
          models and 3D vision for humanoid robots at Isar Robotics, and on
          end-to-end models for automated driving at BMW.
        </p>
        <p>
          Before that I spent four years as a software engineer at Capgemini,
          most recently leading a team of eight. That taught me how to build
          systems that hold up in production. My way into machine learning was
          my research thesis with Bosch: a model that predicts braking from
          camera and vehicle data.
        </p>
      </Intro>
      <AboutSection label="Experience">
        <Entries>
          <Entry
            title="Machine Learning Researcher, World Modeling & Vision"
            org="Isar Robotics, student team, part-time"
            meta="since Nov 2026"
            now
          >
            World modeling and 3D vision for the humanoid robots of TUM&apos;s
            RoboCup team, learning from mostly unlabeled data through
            auto-labeling and distillation.
          </Entry>
          <Entry
            title="Student Research Engineer, Automated Driving"
            org="BMW, part-time"
            meta="since Oct 2026"
            now
          >
            End-to-end deep learning for 3D perception and trajectory planning,
            and C++ simulation pipelines that rerun recorded drives.
          </Entry>
          <Entry
            title="Software Engineer"
            org="Capgemini"
            meta="Oct 2025 – Sep 2026"
          >
            Led a team of eight on an EU-wide VAT-fraud detection platform.
          </Entry>
          <Entry
            title="Software Engineer, Dual Student"
            org="Capgemini"
            meta="Sep 2022 – Sep 2025"
          >
            Led six developers who shipped a real-time monitoring dashboard in
            five months.
          </Entry>
          <Entry
            title="Quantitative Analyst Intern"
            org="AlleAktien"
            meta="Apr 2022 – Sep 2022"
          >
            Quantitative analysis and Python pipelines for financial data.
          </Entry>
        </Entries>
      </AboutSection>
      <Reveal>
        <AboutSection label="Education">
          <Entries>
            <Entry
              title="M.Sc. Robotics, Cognition, Intelligence"
              org="Technical University of Munich"
              meta="since Oct 2026"
              now
            >
              Machine learning, computer vision and autonomous systems.
              Deutschlandstipendium recipient.
            </Entry>
            <Entry
              title="B.Sc. Computer Science"
              org="DHBW Stuttgart"
              meta="Oct 2022 – Sep 2025"
            >
              Research thesis with Bosch: &quot;Multimodal Deep Learning for
              Real-Time Predictive Braking&quot;.
            </Entry>
          </Entries>
        </AboutSection>
      </Reveal>
      <Reveal>
        <AboutSection label="Focus">
          <p>
            World models, 3D perception, end-to-end driving, robotics, edge
            inference.
          </p>
        </AboutSection>
      </Reveal>
    </main>
  </>
);

export default AboutPage;
