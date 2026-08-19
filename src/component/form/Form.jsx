import { useState } from "react";

const API_URL = "https://formspree.io/f/xwlewzlv";

const DEPARTMENTS = [
  "Information Technology",
  "Computer Science",
  "Management",
  "Design",
];

const EXPERIENCE_LEVELS = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  password: "",
  department: "",
  experience: "",
  skills: [],
  subscribe: false,
  message: "",
};

export default function Form() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Skills checkbox
    if (type === "checkbox" && name === "skills") {
      setFormData((prev) => ({
        ...prev,
        skills: checked
          ? [...prev.skills, value]
          : prev.skills.filter((skill) => skill !== value),
      }));
    }

    // Subscribe checkbox
    else if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    }

    // Text, email, password, select, radio, textarea
    else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setSubmitted(false);
    setError("");
  };

  // Submit form to Formspree
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      console.log("Formspree Response:", result);

      if (response.ok) {
        setSubmitted(true);
        setFormData(INITIAL_FORM);
      } else {
        throw new Error(
          result.error || "Form submission failed"
        );
      }
    } catch (err) {
      console.error("Error:", err);

      setError(
        "Something went wrong submitting the form. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmitted(false);
    setError("");
  };

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold text-dark">
            Registration Form
          </h1>

          <p className="text-secondary mb-0">
            Please provide your information below
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">

            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-body p-4 p-md-5">

                {/* Success Message */}
                {submitted && (
                  <div
                    className="alert alert-success"
                    role="alert"
                  >
                    <strong>Success!</strong>{" "}
                    Your form has been submitted successfully.
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div
                    className="alert alert-danger"
                    role="alert"
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  {/* Personal Information */}
                  <div className="mb-4">
                    <h5 className="fw-bold mb-1">
                      Personal Information
                    </h5>

                    <p className="text-muted small">
                      Enter your basic information
                    </p>
                  </div>

                  {/* Name + Email */}
                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-lg"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-lg"
                        placeholder="example@gmail.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      minLength={4}
                    />
                  </div>

                  <hr className="my-4" />

                  {/* Academic Information */}
                  <div className="mb-4">
                    <h5 className="fw-bold mb-1">
                      Academic Information
                    </h5>

                    <p className="text-muted small">
                      Select your department and experience level
                    </p>
                  </div>

                  {/* Department */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Department
                    </label>

                    <select
                      name="department"
                      className="form-select form-select-lg"
                      value={formData.department}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select department
                      </option>

                      {DEPARTMENTS.map((department) => (
                        <option
                          key={department}
                          value={department}
                        >
                          {department}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Experience */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold d-block">
                      Experience Level
                    </label>

                    <div className="row g-2">

                      {EXPERIENCE_LEVELS.map((level) => (
                        <div
                          className="col-md-4"
                          key={level}
                        >
                          <div className="form-check border rounded-3 p-3">

                            <input
                              type="radio"
                              id={`experience-${level}`}
                              name="experience"
                              value={level}
                              className="form-check-input"
                              checked={
                                formData.experience === level
                              }
                              onChange={handleChange}
                              required
                            />

                            <label
                              className="form-check-label"
                              htmlFor={`experience-${level}`}
                            >
                              {level}
                            </label>

                          </div>
                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold d-block">
                      Skills
                    </label>

                    <div className="row">

                      {SKILLS.map((skill) => (
                        <div
                          className="col-6 col-md-3"
                          key={skill}
                        >
                          <div className="form-check">

                            <input
                              type="checkbox"
                              id={`skill-${skill}`}
                              name="skills"
                              value={skill}
                              className="form-check-input"
                              checked={formData.skills.includes(
                                skill
                              )}
                              onChange={handleChange}
                            />

                            <label
                              className="form-check-label"
                              htmlFor={`skill-${skill}`}
                            >
                              {skill}
                            </label>

                          </div>
                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Subscribe */}
                  <div className="mb-4">
                    <div className="form-check">

                    
                   

                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Message
                    </label>

                    <textarea
                      name="message"
                      className="form-control"
                      rows="5"
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Buttons */}
                  <div className="d-flex flex-column flex-sm-row gap-2">

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg flex-grow-1"
                      disabled={loading}
                    >
                      {loading
                        ? "Submitting..."
                        : "Submit Form"}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-lg px-4"
                      onClick={handleReset}
                      disabled={loading}
                    >
                      Reset
                    </button>

                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}