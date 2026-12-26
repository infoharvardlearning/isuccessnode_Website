import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SampleCertificate() {
  useEffect(() => {
    document.title = 'Sample Certificate | ISUCCESSNODE';
  }, []);

  return (
    <section className="document-container">
      <h1>Sample Certificate</h1>

      <div className="document-viewer">
        <img
          src="https://static.wixstatic.com/media/3fb04d_91cb8956da1148529ff1f02f36d599c8~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_90/Sample%20SUCCESSNODE%20CERTIFICATE_page-0001.jpg"
          alt="Sample Certificate"
        />
      </div>

      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>
    </section>
  );
}
