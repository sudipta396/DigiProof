import { useState } from "react";
import "./App.css";

function App() {
  const [showMainInterface, setShowMainInterface] = useState(false);

  const [identityFile, setIdentityFile] = useState(null);
  const [documentFile, setDocumentFile] = useState(null);

  const handleIdentityUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      setIdentityFile(file);
    }
  };

  const handleDocumentUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      setDocumentFile(file);
    }
  };

  const handleVerify = () => {
    if (!identityFile || !documentFile) {
      alert("Please upload both Identity Proof and Government Document.");
      return;
    }

    alert("Verification process started!");
  };

  // --------------------------------
  // LANDING PAGE
  // --------------------------------

  if (!showMainInterface) {
    return (
      <div className="landing-page">

        <div className="landing-content">

          <div className="logo">
            DigiProof
          </div>

          <p className="tagline">
            Making Digital Documents Trustworthy
          </p>

          <h1>
            Fake & Manipulated Government
            <br />
            Document Detection
          </h1>

          <p className="description">
            DigiProof is an intelligent document verification platform
            designed to detect fake, manipulated and tampered government
            documents and help users verify their authenticity.
          </p>

          <button
            className="start-button"
            onClick={() => setShowMainInterface(true)}
          >
            Start Verification →
          </button>

        </div>

      </div>
    );
  }

  // --------------------------------
  // MAIN VERIFICATION INTERFACE
  // --------------------------------

  return (
    <div className="main-page">

      {/* HEADER */}

      <header className="top-header">

        <div className="header-logo">
          DigiProof
        </div>

        <nav>
          <span>Home</span>
          <span>About</span>
          <span>How It Works</span>
          <span>Supported Documents</span>
        </nav>

      </header>


      {/* PAGE TITLE */}

      <section className="verification-header">

        <div className="badge">
          AI-Powered Verification
        </div>

        <h1>
          Verify Your Government Document
        </h1>

        <p>
          Upload your identity proof and the government document
          you want to verify.
        </p>

      </section>


      {/* VERIFICATION FLOW */}

      <section className="verification-container">

        {/* STEP 1 */}

        <div className="upload-card">

          <div className="step-number">
            1
          </div>

          <div className="card-heading">
            <h2>Identity Proof</h2>

            <span>
              Required
            </span>
          </div>

          <p className="card-description">
            Upload a valid identity proof such as Aadhaar Card,
            PAN Card, Voter ID or Passport.
          </p>

          <div className="upload-box">

            <div className="upload-icon">
              ↑
            </div>

            {identityFile ? (
              <>
                <h3>{identityFile.name}</h3>

                <p className="success-text">
                  ✓ Identity proof selected
                </p>
              </>
            ) : (
              <>
                <h3>
                  Upload Identity Proof
                </h3>

                <p>
                  Drag & drop or choose a file
                </p>
              </>
            )}

            <label className="choose-button">
              Choose File

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleIdentityUpload}
              />
            </label>

          </div>

          <div className="supported">
            Supported: Aadhaar • PAN • Voter ID • Passport
          </div>

        </div>


        {/* CONNECTION */}

        <div className="connection">
          ↓
          <span>Compare & Verify</span>
        </div>


        {/* STEP 2 */}

        <div className="upload-card">

          <div className="step-number">
            2
          </div>

          <div className="card-heading">
            <h2>Government Document</h2>

            <span>
              Required
            </span>
          </div>

          <p className="card-description">
            Upload the government certificate or document
            whose authenticity you want to verify.
          </p>

          <div className="upload-box">

            <div className="upload-icon">
              ↑
            </div>

            {documentFile ? (
              <>
                <h3>{documentFile.name}</h3>

                <p className="success-text">
                  ✓ Government document selected
                </p>
              </>
            ) : (
              <>
                <h3>
                  Upload Government Document
                </h3>

                <p>
                  Drag & drop or choose a file
                </p>
              </>
            )}

            <label className="choose-button">
              Choose File

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleDocumentUpload}
              />
            </label>

          </div>

          <div className="supported">
            Supported: JPG • PNG • PDF
          </div>

        </div>

      </section>


      {/* VERIFICATION INFORMATION */}

      <section className="verification-info">

        <h2>
          🔐 How DigiProof Verifies Your Document
        </h2>

        <div className="info-grid">

          <div>
            <strong>01</strong>
            <h3>Identity Matching</h3>
            <p>
              Identity details are compared with the uploaded
              government document.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Document Analysis</h3>
            <p>
              The document is checked for signs of manipulation,
              tampering and inconsistencies.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Verification Result</h3>
            <p>
              DigiProof provides a verification status and
              confidence score.
            </p>
          </div>

        </div>

      </section>


      {/* VERIFY BUTTON */}

      <div className="verify-section">

        <button
          className="verify-button"
          onClick={handleVerify}
          disabled={!identityFile || !documentFile}
        >
          🔍 Verify Document
          <span>→</span>
        </button>

        <p>
          Your uploaded documents are securely processed.
        </p>

      </div>


      {/* BACK BUTTON */}

      <button
        className="back-button"
        onClick={() => setShowMainInterface(false)}
      >
        ← Back to Home
      </button>

    </div>
  );
}

export default App;