import React, { useState } from "react";
import { enhancePrompt, generateImage } from "../utils/apiHelpers";

function WorkflowText() {
  const [prompt, setPrompt] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    const result = await enhancePrompt(prompt);
    setEnhanced(result);
  };

  const handleGenerateImage = async () => {
  setLoading(true);

  const img = await generateImage(enhanced);

  console.log("FINAL IMAGE:", img); // 👈 IMPORTANT

  setImage(img);
  setLoading(false);
};

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Text → Image Workflow</h2>

      <input
        type="text"
        placeholder="Enter your idea..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "300px", padding: "10px" }}
      />

      <br /><br />

      <button onClick={handleEnhance}>Enhance Prompt</button>

      <br /><br />

      {enhanced && (
        <>
          <textarea
            value={enhanced}
            onChange={(e) => setEnhanced(e.target.value)}
            rows="5"
            cols="50"
          />

          <br /><br />

          <button onClick={handleGenerateImage}>
            Generate Image
          </button>
        </>
      )}

      <br /><br />

      {loading && <p>⏳ Generating image...</p>}

      {image ? (
  <div>
    <h3>Generated Image:</h3>
    <img
      src={image}
      alt="Generated"
      style={{ width: "400px", borderRadius: "10px" }}
    />
  </div>
) : (
  <p>No image generated</p>
)}
    </div>
  );
}

export default WorkflowText;