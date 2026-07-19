import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCampers } from "../../services/api";
import symbol from "../../assets/symbol.svg";
import css from "./DetailsPage.module.css";

export default function DetailsPage() {
  const { id } = useParams();
  const [camper, setCamper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: "", email: "" });

  useEffect(() => {
    async function loadCamper() {
      try {
        const data = await getCampers(id);
        setCamper(data);
      } catch (error) {
        console.error("Failed to fetch camper details", error);
      } finally {
        setLoading(false);
      }
    }
    loadCamper();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { name: "", email: "" };

    if (!formData.name) {
      newErrors.name = "Please enter your name.";
      valid = false;
    }
    if (!formData.email || !formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
    } else {
      alert("Booking successful!");
    }
  };

  if (loading) {
    return <div className={css.centerText}>Loading details...</div>;
  }

  if (!camper) {
    return <div className={css.centerText}>Camper not found!</div>;
  }

  const mainImage =
    camper.gallery?.[0]?.original || camper.gallery?.[0]?.thumb;

  return (
    <div className={css.detailsWrapper}>
      <div className={css.topLayout}>
        <div className={css.mediaColumn}>
          <img
            src={mainImage}
            alt={camper.name}
            className={css.heroImage}
          />
          <div className={css.galleryGrid}>
            {camper.gallery?.map((img, idx) => (
              <img
                key={idx}
                src={img.thumb || img.original}
                alt={`${camper.name} view ${idx + 1}`}
                className={css.thumbImage}
              />
            ))}
          </div>
        </div>

        <div className={css.overviewCard}>
          <h2 className={css.title}>{camper.name}</h2>
          <div className={css.metaRow}>
            <span className={css.rating}>
              <svg className={css.starIcon} aria-hidden="true">
                <use xlinkHref={`${symbol}#icon-Rating`}></use>
              </svg>
              {camper.rating} ({camper.reviews?.length || 0} Reviews)
            </span>
            <span className={css.location}>
              <svg className={css.locationIcon} aria-hidden="true">
                <use xlinkHref={`${symbol}#icon-Vector-2`}></use>
              </svg>
              {camper.location}
            </span>
          </div>
          <p className={css.price}>€{camper.price}</p>
          <p className={css.description}>{camper.description}</p>
        </div>
      </div>

      <div className={css.bottomLayout}>
        <div className={css.leftColumn}>
          <div className={css.specSection}>
            <h3 className={css.sectionTitle}>Vehicle details</h3>
            <div className={css.badgeGroup}>
              {camper.transmission && (
                <span className={css.badge}>{camper.transmission}</span>
              )}
              {camper.engine && (
                <span className={css.badge}>{camper.engine}</span>
              )}
              {camper.form && (
                <span className={css.badge}>{camper.form}</span>
              )}
            </div>

            <table className={css.detailTable}>
              <tbody>
                <tr>
                  <td>Form</td>
                  <td>{camper.form}</td>
                </tr>
                <tr>
                  <td>Length</td>
                  <td>{camper.length}</td>
                </tr>
                <tr>
                  <td>Width</td>
                  <td>{camper.width}</td>
                </tr>
                <tr>
                  <td>Height</td>
                  <td>{camper.height}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={css.reviewsSection}>
            <h3 className={css.sectionTitle}>Reviews</h3>
            {camper.reviews?.map((rev, index) => (
              <div key={index} className={css.reviewsCard}>
                <div className={css.reviewHeader}>
                  <div className={css.avatar}>
                    {rev.reviewer_name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h4 className={css.reviewerName}>{rev.reviewer_name}</h4>
                    <div className={css.starsRow}>
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`${css.starIcon} ${
                            i < rev.reviewer_rating
                              ? css.starFilled
                              : css.starEmpty
                          }`}
                          aria-hidden="true"
                        >
                          <use xlinkHref={`${symbol}#icon-Rating`}></use>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className={css.reviewText}>{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={css.rightColumn}>
          <div className={css.bookCard}>
            <h3 className={css.bookTitle}>Book your campervan now</h3>
            <p className={css.bookSubtitle}>
              Stay connected! We are always ready to help you.
            </p>

            <form onSubmit={handleFormSubmit} className={css.bookForm}>
              <div className={css.inputGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Name*"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`${css.formInput} ${errors.name ? css.inputError : ""}`}
                />
                {errors.name && (
                  <p className={css.errorLabel}>{errors.name}</p>
                )}
              </div>

              <div className={css.inputGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`${css.formInput} ${errors.email ? css.inputError : ""}`}
                />
                {errors.email && (
                  <p className={css.errorLabel}>{errors.email}</p>
                )}
              </div>

              <button type="submit" className={css.sendBtn}>
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
