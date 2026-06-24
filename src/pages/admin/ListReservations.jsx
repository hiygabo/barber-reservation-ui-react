import { useEffect, useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { getReservations, acceptReservation } from "../../services/reservationService";
import AnimatedBackground from "../../components/AnimatedBackground";
import "./ListReservations.css";

gsap.registerPlugin(useGSAP);

function ListReservations() {
  const containerRef = useRef(null);
  const [reservations, setReservations] = useState([]);
  const [modalImage, setModalImage] = useState(null);

  const hasAnimatedCards = useRef(false);

  const loadList = () => {
    getReservations().then(setReservations).catch(console.error);
  };

  useEffect(() => {
    loadList();
  }, []);

  useGSAP(() => {
    gsap.from(".admin-title", {
      y: -40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, { scope: containerRef });

  useGSAP(() => {
    if (reservations.length > 0 && !hasAnimatedCards.current) {
      gsap.from(".reservation-card", {
        y: 40,
        opacity: 0,
        scale: 0.95,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
      });
      hasAnimatedCards.current = true;
    }
  }, { scope: containerRef, dependencies: [reservations] });

  const handleCardMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.03,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleCardMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleAccept = async (id) => {
    try {
      await acceptReservation(id);
      alert("Reservation accepted");
      loadList();
    } catch (error) {
      console.error("Error accepting reservation", error);
      alert("An error occurred");
    }
  };

  return (
    <div className="admin-page" ref={containerRef}>
      <AnimatedBackground variant="admin" />
      <h1 className="admin-title">Reservations Dashboard</h1>
      {reservations.length === 0 ? (
        <p className="empty-state">No reservations yet</p>
      ) : (
        <div className="reservations-list">
          {reservations.map((reservation) => {
            let receiptUrl = null;
            if (reservation.receipt_image) {
              const img = reservation.receipt_image;
              receiptUrl = img.startsWith("http") 
                ? img 
                : `http://127.0.0.1:8000/media${img.startsWith("/") ? "" : "/"}${img}`;
                
              console.log("[Receipt] raw:", img, "→ url:", receiptUrl);
            }
            return (
              <div
                key={reservation.id}
                className="reservation-card"
                onMouseEnter={handleCardMouseEnter}
                onMouseLeave={handleCardMouseLeave}
              >
                <h3 className="card-name">{reservation.client_name}</h3>
                <p className="card-details">
                  Phone: {reservation.client_phone}<br />
                  Date: {reservation.date}<br />
                  Time: {reservation.schedule__hour}<br />
                  Barber: {reservation.barber__name}
                </p>

                {receiptUrl && (
                  <div className="receipt-thumb" onClick={() => setModalImage(receiptUrl)}>
                    <img src={receiptUrl} alt="Receipt" />
                    <span className="receipt-overlay">Click to view</span>
                  </div>
                )}

                {receiptUrl && (
                  <div className="card-footer">
                    <span className={`status status-${reservation.state.toLowerCase()}`}>
                      {reservation.state}
                    </span>
                    <div className="card-footer-right">
                      {reservation.state === "PENDING" && (
                        <button className="accept-btn" onClick={() => handleAccept(reservation.id)}>
                          ACCEPT
                        </button>
                      )}
                      <a className="view-receipt-link" href={receiptUrl} target="_blank" rel="noopener noreferrer">
                        View Receipt ↗
                      </a>
                    </div>
                  </div>
                )}

                {!receiptUrl && (
                  <div className="card-footer">
                    <span className={`status status-${reservation.state.toLowerCase()}`}>
                      {reservation.state}
                    </span>
                    <div className="card-footer-right">
                      {reservation.state === "PENDING" && (
                        <button className="accept-btn" onClick={() => handleAccept(reservation.id)}>
                          ACCEPT
                        </button>
                      )}
                      <span className="no-receipt">No receipt</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {modalImage && (
        <div className="modal-overlay" onClick={() => setModalImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={modalImage} alt="Receipt full" />
            <button className="modal-close" onClick={() => setModalImage(null)}>✕</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ListReservations;
