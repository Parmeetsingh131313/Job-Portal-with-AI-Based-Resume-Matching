import React, { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div>
      <h2>Upload Resume</h2>
      <input type="file" onChange={handleUpload} />
      {file && <p>Uploaded: {file.name}</p>}
    </div>
  );
}

export default ResumeUpload;
