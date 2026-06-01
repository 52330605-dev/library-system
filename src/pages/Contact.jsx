import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message sent successfully ✅");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Contact Us 📩</h1>

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <input
          className="form-control mb-3"
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control mb-3"
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Your Message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="btn btn-primary">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
