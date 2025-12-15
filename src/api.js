// src/api.js
const BASE_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:4000/api/v1/pdf"
    : "https://boloformbackend.onrender.com/api/v1/pdf";

// Function to sign PDF
export const signPdf = async ({
  pdfId,
  pdfBase64,
  signatureBase64,
  coordinates,
}) => {
  try {
    const response = await fetch(`${BASE_URL}/sign`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        pdfId,
        pdfBase64,
        signatureBase64,
        coordinates,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("API Error:", data);
      throw new Error(data.error || "Failed to sign PDF");
    }

    return data; 
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

