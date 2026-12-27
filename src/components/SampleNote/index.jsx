import React from "react";
import "./sampleNote.scss";


// SAMPLE NOTE: says that what is shown is not from NOAA
function SampleNote({ text }) {
  return (
    <p className="sample-note" role="status">
      <strong>Sample data.</strong> NOAA could not be reached. {text}
    </p>
  );
}

export default SampleNote;
