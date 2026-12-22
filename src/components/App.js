import React, { useState } from "react";
import MarkdownEditor from "./MarkdownEditor";
import './../styles/styles.css';

const App = () => {
  const [markdown, setMarkdown] = useState("");

  return (
    <div className="app">
      <MarkdownEditor markdown={markdown} onChange={setMarkdown} />
    </div>
  )
}

export default App
