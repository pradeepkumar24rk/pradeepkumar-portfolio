import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Message.css";

const Message = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const sendEmail = (event) => {
    event.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_p543dm4",
        "template_ze1o4em",
        form.current,
        "3G-GCiUTQ6B043c9f"
      )
      .then(
        () => setStatus("sent"),
        (error) => {
          console.error(error.text);
          setStatus("error");
        }
      );
  };

  return (
    <section
      className="section message"
      id="Contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-intro">
        <p className="section-kicker">Have a project in mind?</p>
        <h2 id="contact-title">
          Let’s make
          <br />
          <span>something useful.</span>
        </h2>
        <p>
          I’m looking for opportunities to grow as a web and iOS developer.
          Tell me a little about what you’re working on.
        </p>
        <a className="contact-email" href="mailto:pradeepkumar24rk@gmail.com">
          pradeepkumar24rk@gmail.com
        </a>
      </div>
      <form className="contact-form" ref={form} onSubmit={sendEmail}>
        <div className="form-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            type="text"
            name="user_name"
            autoComplete="name"
            placeholder="Name"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            type="email"
            name="user_email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">How can I help?</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your project or opportunity..."
            rows="5"
            required
          />
        </div>
        <button className="button contact-submit" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
          {status !== "sending" && <span aria-hidden="true">↗</span>}
        </button>
        {status === "sent" && (
          <p className="form-status" role="status">
            Thanks for reaching out. I’ll be in touch soon.
          </p>
        )}
        {status === "error" && (
          <p className="form-status form-status--error" role="alert">
            Your message couldn’t be sent. Please try again or email me directly.
          </p>
        )}
      </form>
    </section>
  );
};

export default Message;
