# BoloForms - Signature Injection Engine (Frontend)

**Role:** Full Stack Developer (MERN)  
**Timeline:** 72 Hours (3 Days)  
**Output:** GitHub Repository + Deployment Link  

---

## 🚀 Context

At BoloForms, our core promise is reliability. When a user places a **signature field** on a legal contract, it must appear in that exact location on the final PDF.  

The challenge:  
- Web browsers (Frontend) and PDF files (Backend) use different coordinate systems.  
- Browsers use **CSS pixels relative to top-left**.  
- PDFs use **points (72 DPI) relative to bottom-left**.  
- Screens vary in size, but the PDF is static.  

This project is a **prototype Signature Injection Engine** that bridges this gap flawlessly.

---

## 🛠 Functional Requirements

### 1. Frontend (The "Responsive" Editor)

- **Tech Stack:** React.js, PDF.js (`react-pdf`)  
- **PDF Viewer:** Renders a sample A4 PDF.  
- **Drag & Drop:** Users can drag fields onto the PDF.  

**Fields Supported:**  
- Text Box  
- Signature field  
- Image Box  
- Date Selector  
- Radio / Checkbox  

**Features:**  
- Resize any field.  
- Responsiveness: Fields remain visually anchored to the correct position across screen sizes (Desktop → Mobile).  
- Users can **draw and save signatures** in the viewer.

**Live Demo:** [Frontend Deployment](https://bolo-form-smoky.vercel.app/)

---

### 2. Backend (The "Burn-In" Engine)

- **Tech Stack:** Node.js, Express, pdf-lib, MongoDB  
- **Endpoint:** `POST /api/v1/pdf/sign`  
- **Payload:** Receives the PDF ID, Signature Image (Base64), and coordinate object from the frontend.  
- **Processing:**  
  - Overlays signature/image onto the PDF.  
  - Maintains **aspect ratio**: Signature fits inside the field without distortion.  
- **Output:** Returns a URL to the newly signed PDF.

**Backend Repo:** [BoloForm Backend](https://github.com/logicscienc/BoloFormBackend)  
**Backend Deployment:** [Render Deployment](https://boloformbackend.onrender.com/)

---

### 3. Security Layer (Audit Trail)

- Calculates **SHA-256 Hash** of the original PDF before signing.  
- Calculates hash of the final signed PDF.  
- Stores these hashes in MongoDB to prove document history.

---

## 📝 Features Demonstrated

- Drag & Drop multiple field types on a PDF.  
- Resize and reposition fields.  
- Signature drawing and injection onto PDF.  
- Responsive placement across screen sizes.  
- PDF signing endpoint integration with backend.  
- SHA-256 hashes stored in MongoDB for audit trail.

---

## 💻 How to Run Locally (Frontend)

1. Clone the repo:  
```bash
git clone https://github.com/logicscienc/BoloFormFrontend.git
cd BoloFormFrontend
```
2. Install dependencies:
```
npm install
```

3. Update API URL in src/api.js:
```
const BASE_URL = "https://boloformbackend.onrender.com/api/v1/pdf";
```

4.Start the frontend:
```
npm start
```

---

## 📐 Coordinate Transformation Logic (Core Concept)

To ensure responsiveness across screen sizes, field positions are stored as **percentages** relative to the rendered PDF page:

- `leftPercent = left / pageWidth`
- `topPercent = top / pageHeight`
- `widthPercent = width / pageWidth`
- `heightPercent = height / pageHeight`

On the backend, these percentages are converted into **PDF coordinates**:

- PDF origin starts at **bottom-left**
- Browser origin starts at **top-left**

Final PDF Y-coordinate:


This guarantees that:
- Fields stay visually anchored on any screen size
- The signature appears at the exact intended location in the final PDF

---

## ⚠️ Known Limitations

- Only the **Signature field** is burned into the final PDF in the backend.
- Other fields (Text, Date, Image, Radio) are fully supported in the editor but not yet persisted in the final PDF.
- Minor pixel-level offset may occur due to PDF rendering vs browser scaling differences, which does not affect logical placement.

These were conscious trade-offs made to prioritize correctness of the core signature injection logic within the given timeline.


---

## 🎥 Video Walkthrough

A short 5-minute walkthrough demonstrating:
- Drag & drop editor
- Signature placement
- Responsive behavior
- Coordinate calculation logic in code

(Video link will be added here)
