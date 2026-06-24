import { useState, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { createReservationWithReceipt } from "../../services/reservationService";
import { getSchedules } from "../../services/schedulesService";
import AnimatedBackground from "../../components/AnimatedBackground";
import qrImage from "../../assets/QR.png";
import "./ReservationForm.css";

gsap.registerPlugin(useGSAP);

function ReservationForm() {
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const [step, setStep] = useState(1);
  const [receiptFile, setReceiptFile] = useState(null);

  const [formData, setFormData] = useState({
    client_name: "",
    client_phone: "",
    date: "",
    schedule_id: "",
  });
  const [availableSchedules, setAvailableSchedules] = useState([]);

  useEffect(() => {
    if (formData.date) {
      getSchedules(formData.date)
        .then((data) => setAvailableSchedules(data))
        .catch((err) => console.error("error", err));
    } else {
      setAvailableSchedules([]);
    }
  }, [formData.date]);

  useGSAP(() => {
    gsap.from(".form-title", { y: -40, opacity: 0, duration: 1, ease: "power3.out" });
    gsap.from(".form-field", { y: 30, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" });
    gsap.from(".submit-btn", { y: 20, opacity: 0, duration: 0.6, delay: 0.6, ease: "power3.out" });
  }, { scope: containerRef });

  const handleMouseMove = (e) => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setReceiptFile(e.target.files[0]);
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!formData.client_name || !formData.client_phone || !formData.date || !formData.schedule_id) {
      alert("Please fill in all fields");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!receiptFile) {
      alert("Please attach your receipt");
      return;
    }
    try {
      const fd = new FormData();
      fd.append("client_name", formData.client_name);
      fd.append("client_phone", formData.client_phone);
      fd.append("date", formData.date);
      fd.append("schedule_id", formData.schedule_id);
      fd.append("receipt_image", receiptFile);
      await createReservationWithReceipt(fd);
      alert("Reservation successful");
      setFormData({ client_name: "", client_phone: "", date: "", schedule_id: "" });
      setReceiptFile(null);
      setStep(1);
    } catch {
      alert("Error creating reservation");
    }
  };

  return (
    <div className="reservation-page" ref={containerRef}>
      <AnimatedBackground variant="form" />
      <div className="reservation-container">
        <div className="step-indicator">
          <span className={`step-dot ${step === 1 ? "step-dot--active" : ""}`}>1</span>
          <span className="step-line" />
          <span className={`step-dot ${step === 2 ? "step-dot--active" : ""}`}>2</span>
        </div>
        <h1 className="form-title">
          {step === 1 ? "Your Details" : "Confirm Payment"}
        </h1>

        <form onSubmit={step === 1 ? handleNextStep : handleSubmit}>
          {step === 1 && (
            <>
              <div className="form-field">
                <label htmlFor="client_name">Name</label>
                <input type="text" id="client_name" name="client_name" value={formData.client_name} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="client_phone">Phone</label>
                <input type="text" id="client_phone" name="client_phone" value={formData.client_phone} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="date">Date</label>
                <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
              </div>
              <div className="form-field">
                <label htmlFor="schedule_id">Schedule</label>
                <select name="schedule_id" id="schedule_id" value={formData.schedule_id} onChange={handleChange} required>
                  <option value="">Select a time</option>
                  {availableSchedules.map((s) => (
                    <option key={s.id} value={s.id}>{s.hour}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="submit-btn">
                Next
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="qr-section">
                <img src={qrImage} alt="Payment QR" className="qr-image" />
                <p className="qr-hint">Scan to pay and attach your receipt below</p>
              </div>
              <div className="form-field">
                <label htmlFor="receipt">Add Receipt</label>
                <div className="file-input-wrapper">
                  <input type="file" id="receipt" name="receipt" accept="image/*,.pdf" onChange={handleFileChange} className="file-input" required />
                  <span className="file-input-label">{receiptFile ? receiptFile.name : "Choose a file"}</span>
                </div>
              </div>
              <button type="submit" className="submit-btn" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
                Confirm Reservation
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

export default ReservationForm;
