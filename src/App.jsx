import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';

import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Persona from './pages/Persona';
import Team from './pages/Team';
import Contact from './pages/Contact';
import PolicyPage from './pages/PolicyPage';
import SampleCertificate from './pages/SampleCertificate';
import SampleInvoice from './pages/SampleInvoice';
import DemoExamPortal from './pages/DemoExamPortal';
import ExamPortal from './pages/ExamPortal';
import ViewMou from './pages/ViewMou';
import ViewMou1 from './pages/ViewMou1';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailure from './pages/PaymentFailure';
import Feedback from './pages/Feedback';

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />
      <CartDrawer />
      <main>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses.html" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/persona" element={<Persona />} />
          <Route path="/persona.html" element={<Persona />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team.html" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact.html" element={<Contact />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/feedback.html" element={<Feedback />} />

          {/* Checkout & Cart */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/checkout.html" element={<Checkout />} />
          <Route path="/cart" element={<Checkout />} />
          <Route path="/cart.html" element={<Checkout />} />

          {/* Payment Success & Failure */}
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-success.html" element={<PaymentSuccess />} />
          <Route path="/payment-failure" element={<PaymentFailure />} />
          <Route path="/payment-failure.html" element={<PaymentFailure />} />

          {/* Policy & Info Pages (rendered directly via PolicyPage to prevent adblock ERR_BLOCKED_BY_CLIENT) */}
          <Route path="/policies" element={<PolicyPage initialTab="home" />} />
          <Route path="/policies.html" element={<PolicyPage initialTab="home" />} />
          <Route path="/policy" element={<PolicyPage initialTab="home" />} />
          <Route path="/policy.html" element={<PolicyPage initialTab="home" />} />
          <Route path="/privacy-policy" element={<PolicyPage initialTab="privacy" />} />
          <Route path="/privacy-policy.html" element={<PolicyPage initialTab="privacy" />} />
          <Route path="/terms-conditions" element={<PolicyPage initialTab="terms" />} />
          <Route path="/terms-conditions.html" element={<PolicyPage initialTab="terms" />} />
          <Route path="/terms-and-conditions" element={<PolicyPage initialTab="terms" />} />
          <Route path="/terms-and-conditions.html" element={<PolicyPage initialTab="terms" />} />
          <Route path="/refund-policy" element={<PolicyPage initialTab="refund" />} />
          <Route path="/refund-policy.html" element={<PolicyPage initialTab="refund" />} />
          <Route path="/service-delivery" element={<PolicyPage initialTab="delivery" />} />
          <Route path="/service-delivery.html" element={<PolicyPage initialTab="delivery" />} />

          {/* Document & Portal Pages */}
          <Route path="/sample-certificate" element={<SampleCertificate />} />
          <Route path="/sample-certificate.html" element={<SampleCertificate />} />
          <Route path="/sample-invoice" element={<SampleInvoice />} />
          <Route path="/sample-invoice.html" element={<SampleInvoice />} />
          <Route path="/demo-exam-portal" element={<DemoExamPortal />} />
          <Route path="/demo-exam-portal.html" element={<DemoExamPortal />} />
          <Route path="/exam-portal" element={<ExamPortal />} />
          <Route path="/exam-portal.html" element={<ExamPortal />} />
          <Route path="/viewmou" element={<ViewMou />} />
          <Route path="/viewmou.html" element={<ViewMou />} />
          <Route path="/viewmou-1" element={<ViewMou1 />} />
          <Route path="/viewmou-1.html" element={<ViewMou1 />} />

          {/* Course Detail Routes */}
          <Route path="/course/:courseId" element={<CourseDetail />} />
          <Route path="/:courseId.html" element={<CourseDetail />} />
          <Route path="/:courseId" element={<CourseDetail />} />
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  );
}
