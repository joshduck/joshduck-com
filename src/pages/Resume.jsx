import React from "react";
import Page from "../components/Page";
import ResumeItem from "../components/ResumeItem";
import ResponsiveSection from "../components/ResponsiveSection";
import data from "../data/resume.json";

export default () => (
  <Page title="Resume">
    <ResponsiveSection
      header={<h1>About Me</h1>}
      body={
        <div>
          <p>
            I’m Head of Engineering for Clipchamp at Microsoft, based in
            Brisbane. My team builds the tools people use to create, edit and
            watch video across Microsoft 365.
          </p>
          <p>
            Before Clipchamp, I led web platform teams at the ABC and the
            team that built Relay at Facebook.
          </p>
        </div>
      }
    />
    <h2>Work</h2>
    {data.work.map((item, i) => <ResumeItem key={i} item={item} />)}
    <h2>Education</h2>
    {data.education.map((item, i) => <ResumeItem key={i} item={item} />)}
  </Page>
);
