import React from "react";
import ResponsiveSection from "./ResponsiveSection";
import Text from "./Text";
import "./ResumeItem.css";

export default ({ item }) => {
  const { company, role, start, end, summary, points } = item;
  return (
    <ResponsiveSection
      className="ResumeItem"
      withDivider
      header={
        <div>
          {company && <h3 className="ResumeItem-company">{company}</h3>}
          {role && (
            <Text display="metadata" block>
              {role}
            </Text>
          )}
          {start && (
            <Text display="metadata" block>
              {start} &mdash; {end}
            </Text>
          )}
        </div>
      }
      body={
        <div>
          {summary && <p>{summary}</p>}
          {points && (
            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
          )}
        </div>
      }
    />
  );
};
