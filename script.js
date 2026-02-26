async function generateImage() {
  // Single input field for all prompt info
  const fullPrompt = document.getElementById("fullPrompt").value || "sunset over mountains, peaceful, warm orange";

  document.getElementById("result").innerHTML = "Generating...";

  try {
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + REPLICATE_API_KEY
      },
      body: JSON.stringify({
        model: "stability-ai/sdxl",  // <-- မင်းသုံးမယ့် model
        input: { prompt: fullPrompt }
      })
    });

    const data = await response.json();

    if (data.output && data.output[0]) {
      document.getElementById("result").innerHTML = `<img src="${data.output[0]}" />`;
    } else {
      document.getElementById("result").innerHTML = "No image returned. Try another prompt.";
    }

  } catch (error) {
    console.error(error);
    document.getElementById("result").innerHTML = "Error generating image. Check API key and network.";
  }
}