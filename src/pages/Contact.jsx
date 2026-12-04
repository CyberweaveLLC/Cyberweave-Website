
import { useState } from "react";
import emailjs from "@emailjs/browser";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const topics = [
  "Desktop/Laptop",
  "Mobile Device (tablet/phone)",
  "Software Development",
  "Website Services",
  "Other Topic",
  "Scam/Fraud"
];

const states = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming"
];

export default function Contact() {
const [preferredContact, setPreferredContact] = useState("Call");
const [topic, setTopic] = useState("");
const [status, setStatus] = useState("");
const [sending, setSending] = useState(false);
const [errors, setErrors] = useState({});
const [phone, setPhone] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    
    if (formData.get("website")) {
      return;
    }

    const validationErrors = {};
    const email = String(formData.get("email") || "").trim();

    if (!phone || !isValidPhoneNumber(phone)) {
      validationErrors.phone = "Please enter a valid phone number.";
    }

    if (preferredContact === "Email" && !email) {
      validationErrors.email = "Please enter your email address.";
    } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationErrors.email = "Please enter a valid email address.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstError = Object.keys(validationErrors)[0];

      const field = form.querySelector(`[name="${firstError}"]`);

      if (field) {
        field.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

        field.focus({ preventScroll: true });
      }

      return;
    }

    setSending(true);

    const templateParams = {
      from_name: formData.get("name"),
      address: formData.get("address") || "Not provided",
      phone: phone,
      email: formData.get("email") || "Not provided",
      preferred_contact: preferredContact,
      topic: topic === "Other Topic"
        ? `Other: ${formData.get("other_topic") || "Not specified"}`
        : topic,
      request_description: formData.get("request_description"),
      submitted_at: new Date().toLocaleString(),
    };

    try {
      await emailjs.send(
        "service_cvefh3t",
        "template_vhimexm",
        templateParams,
        "Z9u7AJmpNyUnNcm6q"
      );

      setStatus("Your message has been sent successfully. Thank you for contacting Cyberweave!");
      form.reset();
      setPhone("");
      setTopic("");
      setPreferredContact("Call");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus(
        "We couldn't send your message right now. Please try again or contact us by another method."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <Header />

      <main className="contact-page">
        <section className="contact-hero">
          <p className="contact-eyebrow">CONTACT US</p>
          <h1>
            Let's Talk <span>Technology.</span>
          </h1>
          <p>
            Tell us a little about yourself and what you need help with.
            We'll review your request and get in touch!
          </p>
        </section>

        <section className="contact-form-section">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div style={{ display: "none" }} aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="contact-form-heading">
              <h2>Contact Request</h2>
              <p>Fields marked with * are required.</p>
            </div>

            <div className="contact-fields-grid">
            <div className="contact-field">
              <label htmlFor="first-name">First Name *</label>
              <input
                id="first-name"
                name="first_name"
                type="text"
                autoComplete="given-name"
                placeholder="First name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="last-name">Last Name *</label>
              <input
                id="last-name"
                name="last_name"
                type="text"
                autoComplete="family-name"
                placeholder="Last name"
                required
              />
            </div>

            <div className="contact-field contact-street">
              <label htmlFor="street-address">Street Address</label>
              <input
                id="street-address"
                name="street_address"
                type="text"
                autoComplete="street-address"
                placeholder="Street address"
              />
            </div>

            <div className="contact-address-grid">
              <div className="contact-field">
                <label htmlFor="city">City</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="City"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="state">State</label>
                <select
                  id="state"
                  name="state"
                  autoComplete="address-level1"
                  defaultValue=""
                >
                  <option value="">State</option>

                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="zipcode">ZIP Code</label>
                <input
                  id="zipcode"
                  name="zipcode"
                  type="text"
                  autoComplete="postal-code"
                  placeholder="ZIP code"
                />
              </div>
            </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number *</label>

                <PhoneInput
                  id="contact-phone"
                  name="phone"
                  defaultCountry="US"
                  international
                  countryCallingCodeEditable={false}
                  value={phone}
                  onChange={(value) => {
                    setPhone(value);

                    if (value && isValidPhoneNumber(value)) {
                      setErrors((previous) => ({
                        ...previous,
                        phone: undefined
                      }));
                    }
                  }}
                  autoComplete="tel"
                  placeholder="Your phone number"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  required
                />

                {errors.phone && (
                  <p id="phone-error" className="contact-field-error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  onChange={(event) => {
                  const email = event.target.value.trim();

                  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    setErrors((previous) => ({
                      ...previous,
                      email: undefined
                    }));
                  }
                }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />

                {errors.email && (
                  <p id="email-error" className="contact-field-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <fieldset className="contact-fieldset">
              <legend>Preferred Contact Method *</legend>
              <div className="contact-options">
                {["Call", "Text", "Email"].map((method) => (
                  <label className="contact-option" key={method}>
                    <input
                      type="radio"
                      name="preferred_contact"
                      value={method}
                      checked={preferredContact === method}
                      onChange={() => setPreferredContact(method)}
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
              {preferredContact === "Email" && (
                <p className="contact-field-hint">
                  Please provide an email address above.
                </p>
              )}
            </fieldset>

            <fieldset className="contact-fieldset">
              <legend>What is your request about? *</legend>
              <div className="contact-topic-grid">
                {topics.map((item) => (
                  <label className="contact-topic-option" key={item}>
                    <input
                      type="radio"
                      name="topic_choice"
                      value={item}
                      checked={topic === item}
                      onChange={() => setTopic(item)}
                      required
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              {topic === "Other Topic" && (
                <div className="contact-field contact-other-topic">
                  <label htmlFor="other-topic">
                    Please describe your topic *
                  </label>
                  <input
                    id="other-topic"
                    name="other_topic"
                    type="text"
                    placeholder="What do you need help with?"
                    required
                  />
                </div>
              )}
            </fieldset>

            <div className="contact-field">
              <label htmlFor="request-description">
                Request Description *
              </label>
              <textarea
                id="request-description"
                name="request_description"
                rows="7"
                placeholder="Describe the issue you're experiencing or the project you have in mind..."
                required
              />
            </div>

            <p className="contact-privacy-note">
              Please don't include passwords, payment information, or other
              sensitive account details in this form. Also note if you drop off your device for service, be sure to backup your data or request a data backup.
              Cyberweave and its partners are NOT responsible for the loss of data.
            </p>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="primary-button contact-submit"
              disabled={sending}
            >
              {sending ? "Sending Request..." : "Send Contact Request"}
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
