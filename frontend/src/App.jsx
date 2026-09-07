import { useState } from "react";
import "./App.css";

function App() {
  const [showMainInterface, setShowMainInterface] = useState(false);

  const [identityType, setIdentityType] = useState("");
  const [identityFile, setIdentityFile] = useState(null);

  // --------------------------------
  // IDENTITY DOCUMENT UPLOAD
  // --------------------------------

  const handleIdentityUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      setIdentityFile(file);
    }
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

          <div className="official-badge">
            Government Document Verification System
          </div>

          <h1>
            Detect Fake & Manipulated
            <br />
            Identity Documents
          </h1>

          <p className="description">
            DigiProof is a professional document verification platform
            designed for authorized government officials to examine
            identity documents submitted by applicants and detect
            potential forgery, manipulation and tampering.
          </p>

          <button
            className="start-button"
            onClick={() => setShowMainInterface(true)}
          >
            Start Verification →
          </button>

          <p className="landing-note">
            For authorized government and verification personnel only
          </p>

        </div>

      </div>
    );
  }


  // --------------------------------
  // MAIN VERIFICATION PAGE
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


      {/* PAGE HEADER */}

      <section className="verification-header">

        <div className="badge">
          AI-Powered Document Verification
        </div>

        <h1>
          Verify Identity Document
        </h1>

        <p>
          Select the document type and upload the identity document
          submitted by the applicant for verification.
        </p>

      </section>


      {/* IDENTITY PROOF CONTAINER */}

      <section className="verification-container">

        <div className="upload-card">

          {/* STEP */}

          <div className="step-number">
            1
          </div>


          {/* CARD HEADING */}

          <div className="card-heading">

            <h2>
              Identity Proof
            </h2>

            <span>
              Required
            </span>

          </div>


          {/* DESCRIPTION */}

          <p className="card-description">
            Select the type of identity document submitted by the
            applicant and upload it for authenticity verification.
          </p>


          {/* DOCUMENT TYPE */}

          <label className="select-label">
            Identity Document Type
          </label>

          <select
            className="identity-select"
            value={identityType}
            onChange={(event) => {
              setIdentityType(event.target.value);
              setIdentityFile(null);
            }}
          >

            <option value="">
              Select Identity Proof
            </option>

            <option value="Aadhaar Card">
              Aadhaar Card
            </option>

            <option value="PAN Card">
              PAN Card
            </option>

            <option value="Voter ID">
              Voter ID
            </option>

            <option value="Passport">
              Passport
            </option>

          </select>


          {/* UPLOAD AREA */}

          <div className="upload-box">

            <div className="upload-icon">
              ↑
            </div>


            {identityFile ? (

              <>
                <h3 className="file-name">
                  {identityFile.name}
                </h3>

                <p className="success-text">
                  ✓ Document uploaded successfully
                </p>
              </>

            ) : (

              <>
                <h3>
                  {identityType
                    ? `Upload ${identityType}`
                    : "Select Document Type First"}
                </h3>

                <p>
                  Upload the identity document submitted by the applicant
                </p>
              </>

            )}


            {/* CHOOSE FILE */}

            <label
              className={`choose-button ${
                !identityType ? "disabled-button" : ""
              }`}
            >

              Choose File

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={handleIdentityUpload}
                disabled={!identityType}
              />

            </label>

          </div>


          {/* SUPPORTED FORMATS */}

          <div className="supported">

            Supported: Aadhaar • PAN • Voter ID • Passport

          </div>

        </div>

      </section>


      {/* VERIFICATION INFORMATION */}

      <section className="verification-info">

        <h2>
          🔐 DigiProof Document Verification
        </h2>

        <div className="info-grid">

          <div>

            <strong>
              01
            </strong>

            <h3>
              Document Analysis
            </h3>

            <p>
              The uploaded identity document is analyzed for
              signs of manipulation, alteration and forgery.
            </p>

          </div>


          <div>

            <strong>
              02
            </strong>

            <h3>
              Authenticity Check
            </h3>

            <p>
              Document characteristics and available information
              are examined to identify suspicious inconsistencies.
            </p>

          </div>


          <div>

            <strong>
              03
            </strong>

            <h3>
              Verification Result
            </h3>

            <p>
              The system provides a verification status with
              supporting evidence and confidence information.
            </p>

          </div>

        </div>

      </section>


      {/* STATUS AREA */}

      {identityFile && (

        <div className="ready-section">

          <div className="ready-icon">
            ✓
          </div>

          <div>
            <h3>
              Document Ready for Verification
            </h3>

            <p>
              {identityType} has been uploaded successfully.
            </p>
          </div>

        </div>

      )}


      {/* BACK BUTTON */}

      <button
        className="back-button"
        onClick={() => {
          setShowMainInterface(false);
          setIdentityType("");
          setIdentityFile(null);
        }}
      >
        ← Back to Home
      </button>

    </div>
  );
}

export default App;