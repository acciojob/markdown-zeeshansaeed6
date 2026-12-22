import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

const MarkdownEditor = ({ markdown, onChange }) => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    setPreview(markdown);
  }, [markdown]);

  return (
    <>
      <textarea className="textarea" value={markdown} onChange={(e) => onChange(e.target.value)} />
      <div className="preview">
        {preview === null ? <p className="loading">Loading...</p> : <ReactMarkdown>{preview}</ReactMarkdown>}
      </div>
    </>
  );
};

export default MarkdownEditor;
