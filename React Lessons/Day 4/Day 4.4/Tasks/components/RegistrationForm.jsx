import { useState } from "react";
import FormField from "./FormField.jsx";
import SubmitButton from "./SubmitButton.jsx";

const initialValues = {
  fullName: "",
  email: "",
  mobile: "",
  course: "",
  password: "",
  confirmPassword: "",
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^\d{10}$/;

function validateForm(values) {
  const errors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!mobileRegex.test(values.mobile.trim())) {
    errors.mobile = "Mobile number must be exactly 10 digits.";
  }

  if (!values.course) {
    errors.course = "Please select a course.";
  }

  if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

function RegistrationForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [summary, setSummary] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      setErrors(validateForm(nextValues));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      mobile: true,
      course: true,
      password: true,
      confirmPassword: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setSummary(null);
      return;
    }

    // Password is intentionally excluded from summary and never logged/stored
    setSummary({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
      course: values.course,
    });
    setValues(initialValues);
    setTouched({});
    setErrors({});
  };

  return (
    <section className="card">
      <h2>Student Registration Form (Day 4.4 &amp; Section D)</h2>
      <p className="muted">
        Controlled inputs, mobile-first 1→2 column responsive grid, validation
        on blur and submit, and accessible error messages.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <FormField
            id="reg-name"
            name="fullName"
            label="Full Name"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.fullName ? errors.fullName : ""}
            placeholder="e.g. Prince Mistry"
            autoComplete="name"
          />

          <FormField
            id="reg-email"
            name="email"
            label="Email Address"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.email ? errors.email : ""}
            placeholder="you@example.com"
            autoComplete="email"
          />

          <FormField
            id="reg-mobile"
            name="mobile"
            label="Mobile Number (10 digits)"
            type="tel"
            value={values.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.mobile ? errors.mobile : ""}
            placeholder="9876543210"
            autoComplete="tel"
          />

          <FormField
            id="reg-course"
            name="course"
            label="Course"
            error={touched.course ? errors.course : ""}
          >
            <select
              id="reg-course"
              name="course"
              value={values.course}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.course && errors.course ? "input-error" : ""}
              aria-invalid={Boolean(touched.course && errors.course)}
              aria-describedby={
                touched.course && errors.course ? "reg-course-error" : undefined
              }
            >
              <option value="">-- Select a course --</option>
              <option value="Full-Stack MERN">Full-Stack MERN</option>
              <option value="Frontend React">Frontend React</option>
              <option value="Backend Node.js">Backend Node.js</option>
            </select>
          </FormField>

          <FormField
            id="reg-password"
            name="password"
            label="Password (min 8 chars)"
            type="password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.password ? errors.password : ""}
            placeholder="Enter password"
            autoComplete="new-password"
          />

          <FormField
            id="reg-confirm-password"
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.confirmPassword ? errors.confirmPassword : ""}
            placeholder="Re-enter password"
            autoComplete="new-password"
          />
        </div>

        <SubmitButton label="Register Student" />
      </form>

      {summary && (
        <div className="success-box" role="status">
          <strong>Registration successful!</strong>
          <ul>
            <li>Name: {summary.fullName}</li>
            <li>Email: {summary.email}</li>
            <li>Mobile: {summary.mobile}</li>
            <li>Course: {summary.course}</li>
          </ul>
        </div>
      )}
    </section>
  );
}

export default RegistrationForm;
