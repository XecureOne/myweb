import React from "react";
import "../Styles/GetSecured.css";
import { useState, useEffect, useCallback } from "react";
import { RxCross2 } from "react-icons/rx";
import { sendLead, LeadError, LEADS_EMAIL } from "../lib/leads";
import Turnstile from "./Turnstile";
import { toast } from "react-toastify";


const purposeOptions = [
  { value: "general", label: "General Meeting" },
  { value: "technical", label: "Technical Support" },
  { value: "feedback", label: "Feedback" },
  { value: "explore", label: "Explore Service" },
  { value: "other", label: "Other" },
];
// The current local time in the format a datetime-local field uses, so past times can't be picked.
function localNow() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function GetSecured() {
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);

  const openPopUp = () => setIsPopUpOpen(true);
  const closePopUp = () => setIsPopUpOpen(false);

  useEffect(() => {
    if (isPopUpOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isPopUpOpen]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [purpose, setPurpose] = useState("");
  const [otherPurpose, setOtherPurpose] = useState("");
  const [dateTime, setDateTime] = useState(""); // "YYYY-MM-DDTHH:MM" from the browser's own date-and-time field

  const [website, setWebsite] = useState(""); // hidden field: only bots fill it in
  const [turnstileToken, setTurnstileToken] = useState("");
  const onToken = useCallback((t) => setTurnstileToken(t), []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalPurpose = purpose === "other" ? otherPurpose : purpose;
    if (!finalPurpose || !dateTime) {
      toast.warning("Please complete all required fields");
      return;
    }
    // The visitor's own local time, with their time zone, so nobody has to convert.
    // (dateStyle can't be combined with timeZoneName, so the zone is added separately.)
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const when = `${new Date(dateTime).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} ${zone}`.trim();
    const label = purposeOptions.find((o) => o.value === finalPurpose)?.label || finalPurpose;

    setLoading(true);
    try {
      const result = await sendLead(
        "booking",
        { name, email, purpose: label, when, message, website },
        turnstileToken
      );
      if (result === "sent") {
        toast.success("Thanks! We'll confirm your consultation by email.");
      } else {
        toast.info(`Your email app has opened with the details. Press send, or write to ${LEADS_EMAIL}.`, {
          autoClose: 8000,
        });
      }
      setName("");
      setEmail("");
      setPurpose("");
      setOtherPurpose("");
      setDateTime("");
      setMessage("");
      closePopUp();
    } catch (error) {
      toast.error(error instanceof LeadError ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="get-secured-now-section">
        <div className="get-secured-now">
          <div className="card get-secured-card">
            <div className="blur-circle circle1 getsecured-circle1"></div>
            <div className="blur-circle circle2 getsecured-circle2"></div>
            <div className="blur-circle circle3 getsecured-circle3"></div>
          </div>
          <div className="get-secured-content">
            <div className="title-tag blue-tag getsecured-tag">
              <p>Get Secured Now</p>
            </div>
            <h1 className="heading">
              Every business deserves the freedom{" "}
              <span>to grow safely and confidently.</span>
            </h1>
            <p className="sub-heading">
              Partner with XecureOne and gain immediate access to certified
              cybersecurity experts dedicated to protecting your digital assets.
              — fast, reliable, and trusted
            </p>
            <button className="bookconsult-button" onClick={openPopUp}>
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
      {/* Pop Up*/}
      {isPopUpOpen && (
        <div className="popup-overlay" onClick={closePopUp}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <div className="circle-close">
              <RxCross2 className="circle-crs-icon" onClick={closePopUp} />
            </div>

            <h2 className="p-heading">Book Your Consultation</h2>
            <p className="p-sub-heading">
              Please fill out the form and our team will get in touch with you.
            </p>

            <div className="popup-flex">
              <div className="popup-left">
                <h3>What happens next</h3>
                <ul>
                  <li>We confirm a time by email, usually within one working day.</li>
                  <li>A free 30-minute call about what you need tested and why.</li>
                  <li>A fixed quote in writing before any work starts.</li>
                </ul>
              </div>
              <div className="popup-right">
                <form className="consultation-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Name :</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter your name "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email :</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group half" style={{ width: "40%" }}>
                      <label>Purpose</label>
                      <select
                        className="form-input-purpose"
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        required
                      >
                        <option value="" disabled>
                          Select purpose
                        </option>
                        {purposeOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {purpose === "other" && (
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Please specify"
                          value={otherPurpose}
                          onChange={(e) => setOtherPurpose(e.target.value)}
                          required
                        />
                      )}
                    </div>
                    <div className="form-group half" style={{ width: "60%" }}>
                      <label htmlFor="consult-when">Date & Time</label>
                      <input
                        type="datetime-local"
                        id="consult-when"
                        className="form-input"
                        value={dateTime}
                        onChange={(e) => setDateTime(e.target.value)}
                        min={localNow()}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Message :</label>
                    <textarea
                      className="form-input textarea"
                      value={message}
                      placeholder="Enter your message here..."
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  {/* Bot trap: hidden from people and screen readers; bots that fill it in are ignored. */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                    <label>
                      Leave this empty
                      <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>
                  <Turnstile onToken={onToken} />
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={loading}
                  >
                    {loading ? "Submitting..." : "Submit Now"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GetSecured;
