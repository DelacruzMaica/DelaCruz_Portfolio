import { useState } from "react";
import emailjs from "@emailjs/browser";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState("");

// Handle input change
const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

// Validate inputs
const validate = () => {
  if (!formData.name || !formData.email || !formData.message) {
  return "Please fill in all fields.";
  }
  const emailPattern = /\S+@\S+\.\S+/;
    if (!emailPattern.test(formData.email)) {
    return "Invalid email format.";
  }

  return "";
};

// Submit form
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const error = validate();
  if (error) {
    setStatus(error);
    return;
  }

  setLoading(true);
  setStatus("");
  
  try {
  const serviceID = import.meta.env.VITE_EMAIL_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;

  if (!serviceID || !templateID || !publicKey) {
    setStatus("EmailJS is not configured properly.");
    setLoading(false);
    return;
  }

  const response = await emailjs.send(
    serviceID,
    templateID,
    {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    },
    publicKey
  );

  console.log("SUCCESS:", response);
  setStatus("Message sent successfully!");

  setFormData({
    name: "",
    email: "",
    message: "",
  });

} catch (error) {
  console.error("ERROR:", error);
  setStatus("Failed to send message.");
}
  setLoading(false);
};
    return(
         <div className="container py-5">

  {/* Header */}
  <div className="text-center mb-5">
    <h2 className="fw-bold">Contact Me</h2>
    <p className="text-muted">I’d love to hear your feedback or questions</p>
  </div>

  <div className="page-dark d-flex align-items-center">

  <div className="container">

    <div className="row justify-content-center align-items-stretch g-4">

      {/* LEFT: Contact Form */}
      <div className="col-md-6">

        <div className="card p-4 shadow-sm h-100">

          <h3 className="text-center mb-3">Contact Me</h3>

          <form onSubmit={handleSubmit}>

            <input
              className="form-control mb-3"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-3"
              name="message"
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
            />

            <button className="btn btn-dark w-100">
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p className="text-center mt-3 text-muted">{status}</p>
            )}

          </form>

        </div>

      </div>

      {/* RIGHT: Alternative Contact */}
      <div className="col-md-4">

        <div className="card p-4 shadow-sm h-100">

          <h4 className="mb-3">Or you can contact me through:</h4>

          <p>📧 Email: 20256544@s.ubaguio.edu</p>
          <p>📱 Phone: +63 906 476 6685</p>
          <p>📍 Location: Baguio City</p>

          <hr />

          <p className="text-muted">
            Feel free to reach out anytime!
          </p>

        </div>

      </div>

    </div>

  </div>

</div>
  </div>

    );
}
