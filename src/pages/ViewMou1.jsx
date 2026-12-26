import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ViewMou1() {
  useEffect(() => {
    document.title = 'View PMI Recognition | ISUCCESSNODE';
  }, []);

  return (
    <section className="mou-page-container">
      <div className="mou-split-layout">
        <div className="mou-text-block">
          <h2>Agreement of Partnership:</h2>
          <p>
            This Partnership &amp; Recognition Agreement establishes a formal collaboration between PMI University and
            I-SUCCESSNODE (OPC) Pvt. Ltd., under which PMI University officially recognizes and validates I-SUCCESSNODE
            as an Authorized Academic &amp; Institutional Partner after due assessment of its operational, academic, and
            ethical standards. The agreement enables I-SUCCESSNODE to support and facilitate PMI University's education,
            certification, learner engagement, and academic coordination initiatives in alignment with the University's
            policies, while allowing limited use of PMI University's name and branding for approved partnership
            activities. Both parties commit to maintaining quality standards, confidentiality, data protection, and
            compliance with applicable laws, with financial terms and project specifics to be governed by separate
            written arrangements. The partnership is established for a defined term, includes provisions for
            termination, dispute resolution, force majeure, and intellectual property protection, and is governed by
            the laws of India, thereby formalizing a structured, transparent, and mutually beneficial academic
            partnership.
          </p>

          <Link to="/" className="back-btn">
            ← Back to Home
          </Link>
        </div>

        <div className="mou-images-stack">
          <img
            src="https://static.wixstatic.com/media/3fb04d_99ecb74db73f4e75971d4098e07607be~mv2.png/v1/fill/w_800,h_1100,al_c,q_90/1.png"
            alt="Recognition Page 1"
          />
          <img
            src="https://static.wixstatic.com/media/3fb04d_879be1be382b4525811db4e3e38e95cc~mv2.png/v1/fill/w_800,h_1100,al_c,q_90/2.png"
            alt="Recognition Page 2"
          />
          <img
            src="https://static.wixstatic.com/media/3fb04d_f2dd16b1df28430d8bf601b4620d37c4~mv2.png/v1/fill/w_800,h_1100,al_c,q_90/3.png"
            alt="Recognition Page 3"
          />
        </div>
      </div>
    </section>
  );
}
