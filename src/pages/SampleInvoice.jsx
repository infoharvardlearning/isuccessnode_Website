import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SampleInvoice() {
  useEffect(() => {
    document.title = 'Sample Invoice | ISUCCESSNODE';
  }, []);

  return (
    <section className="document-container">
      <h1>Sample Invoice</h1>

      <div className="document-viewer">
        <img
          src="https://static.wixstatic.com/media/3fb04d_9d0cd52a85994a7ca07cb53c1e72da05~mv2.jpg/v1/fill/w_1200,h_1700,al_c,q_90/Sample%20Invoice_page-0001.jpg"
          alt="Sample Invoice"
        />
      </div>

      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>
    </section>
  );
}
