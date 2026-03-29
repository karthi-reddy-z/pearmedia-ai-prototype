export const enhancePrompt = async (text) => {
  try {
    const res = await fetch("http://localhost:5000/enhance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();
    console.log("Enhance Response:", data);

    return data.result;
  } catch (error) {
    console.error(error);
    return "Error enhancing";
  }
};

export const generateImage = async (prompt) => {
  try {
    const res = await fetch("http://localhost:5000/generate-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    console.log("Image Response:", data);

    // 🔥 IMPORTANT FIX
    if (data.image) {
      return data.image;
    } else {
      return null;
    }

  } catch (error) {
    console.error(error);
    return null;
  }
};