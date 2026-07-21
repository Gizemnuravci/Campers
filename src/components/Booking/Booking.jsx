import { useState } from "react";
import css from "./Booking.module.css";

export default function Booking() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setFormData({ name: "", email: "" });
      alert("Booking successful!");
    }
  };

  return (
    <div className={css.bookCard}>
      <h3 className={css.bookTitle}>Book your campervan now</h3>
      <p className={css.bookSubtitle}>Stay connected! We are always ready to help you.</p>

      <form onSubmit={handleFormSubmit} className={css.bookForm}>
        <div className={css.inputGroup}>
          <input type="text"
            name="name"
            placeholder="Name*"
            value={formData.name}
            onChange={handleInputChange}
            className={`${css.formInput} ${errors.name ? css.inputError : ""}`}
          />
          {errors.name && <p className={css.errorLabel}>{errors.name}</p>}
        </div>

        <div className={css.inputGroup}>
          <input type="text"
            name="email"
            placeholder="Email*"
            value={formData.email}
            onChange={handleInputChange}
            className={`${css.formInput} ${errors.email ? css.inputError : ""}`}
          />

          {errors.email && <p className={css.errorLabel}>{errors.email}</p>}
        </div>
        <button type="submit" className={css.sendBtn}>Send</button>
      </form>

    </div>
  );
}