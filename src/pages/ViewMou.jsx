import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ViewMou() {
  useEffect(() => {
    document.title = 'View MoU | ISUCCESSNODE';
  }, []);

  return (
    <section className="mou-page-container">
      <div className="mou-text-block">
        <h2>Agreement with MoE:</h2>
        <p>
          Pursuant to the Memorandum of Understanding (MoU) executed on 11 July 2024 between the Ministry of Education,
          Government of India, and I-SUCCESSNODE (OPC) Pvt Ltd, the Ministry formally accorded recognition to
          I-SUCCESSNODE after due assessment of its organizational capabilities, technical competence, and alignment
          with national education objectives. The agreement establishes a framework of recognition and strategic
          collaboration in areas such as digital learning, skill development, assessment systems, academic content
          development, and capacity-building initiatives, in alignment with national priorities including NEP 2020. This
          recognition under the MoU reflects the Ministry's acknowledgment of I-SUCCESSNODE as a credible and capable
          organization for participation in education-related initiatives, subject to applicable laws, policies, and
          project-specific approvals.
        </p>
        <Link to="/" className="back-btn" style={{ marginTop: '2rem' }}>
          ← Back to Home
        </Link>
      </div>

      <div className="mou-images-grid">
        <img
          src="https://static.wixstatic.com/media/3fb04d_7b7ba2cf28794c8abad9fbf0edcef547~mv2.jpg/v1/fill/w_1200,h_1700,al_c,q_90/moe-1_page-0001.jpg"
          alt="MoU Page 1"
        />
        <img
          src="https://static.wixstatic.com/media/3fb04d_a70db84f22ba418eae5f08f84c4e0971~mv2.jpg/v1/fill/w_1200,h_1700,al_c,q_90/moe-2_page-0001.jpg"
          alt="MoU Page 2"
        />
      </div>
    </section>
  );
}
