import React, { useState, useEffect, useRef } from 'react';
import './SettingsForm.css';

interface FormValues {
  fullName: string;
  email: string;
  username: string;
  bio: string;
  theme: 'light' | 'dark' | 'system';
  emailNotifications: boolean;
  pushNotifications: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  username?: string;
  bio?: string;
  [key: string]: string | undefined;
}

const SettingsForm: React.FC = () => {
  // Initial state loaded from localStorage or defaults
  const [values, setValues] = useState<FormValues>(() => {
    const saved = localStorage.getItem('user_profile_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fall back to defaults
      }
    }
    return {
      fullName: 'Jane Doe',
      email: 'jane.doe@example.com',
      username: 'janedoe',
      bio: 'Software engineer and design enthusiast.',
      theme: 'system',
      emailNotifications: true,
      pushNotifications: false,
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Keep track of form submission status for focus management
  const successBannerRef = useRef<HTMLDivElement>(null);

  // Live theme switching
  useEffect(() => {
    const root = document.documentElement;
    if (values.theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', values.theme);
    }
  }, [values.theme]);

  // Focus success banner when it is shown
  useEffect(() => {
    if (submitSuccess && successBannerRef.current) {
      successBannerRef.current.focus();
    }
  }, [submitSuccess]);

  const validateField = (name: keyof FormValues, value: any): string => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          return 'Full name is required.';
        }
        if (value.trim().length < 2) {
          return 'Full name must be at least 2 characters.';
        }
        if (!/^[a-zA-Z\s]+$/.test(value)) {
          return 'Full name can only contain letters and spaces.';
        }
        return '';
      case 'email':
        if (!value.trim()) {
          return 'Email address is required.';
        }
        // standard regex for email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return 'Please enter a valid email address.';
        }
        return '';
      case 'username':
        if (!value.trim()) {
          return 'Username is required.';
        }
        if (value.trim().length < 3) {
          return 'Username must be at least 3 characters.';
        }
        if (!/^[a-zA-Z0-9]+$/.test(value)) {
          return 'Username must be alphanumeric (no spaces or special characters).';
        }
        return '';
      case 'bio':
        if (value.length > 200) {
          return 'Bio cannot exceed 200 characters.';
        }
        return '';
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    let val: any = value;

    if (type === 'checkbox') {
      val = (e.target as HTMLInputElement).checked;
    }

    setValues((prev) => ({
      ...prev,
      [name]: val,
    }));

    // If the field was already touched, validate it on-the-fly
    if (touched[name]) {
      const error = validateField(name as keyof FormValues, val);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const error = validateField(name as keyof FormValues, val);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate all fields
    const formErrors: FormErrors = {};
    let hasErrors = false;

    (Object.keys(values) as Array<keyof FormValues>).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) {
        formErrors[field] = error;
        hasErrors = true;
      }
    });

    setErrors(formErrors);
    
    // Mark all as touched
    const touchedFields: Record<string, boolean> = {};
    Object.keys(values).forEach((field) => {
      touchedFields[field] = true;
    });
    setTouched(touchedFields);

    if (hasErrors) {
      // Focus on the first element with error for accessibility
      const firstErrorField = Object.keys(formErrors)[0];
      if (firstErrorField) {
        const element = document.getElementById(firstErrorField);
        if (element) {
          element.focus();
        }
      }
      return;
    }

    // Submit form
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      // Simulate 1s network latency
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Save settings to localStorage
      localStorage.setItem('user_profile_settings', JSON.stringify(values));
      setSubmitSuccess(true);
    } catch (err) {
      // Handle potential errors here
    } finally {
      setIsSubmitting(false);
    }
  };

  // Bio length styling class
  const getBioCounterClass = () => {
    const len = values.bio.length;
    if (len >= 200) return 'char-counter limit';
    if (len >= 170) return 'char-counter warning';
    return 'char-counter';
  };

  return (
    <div className="settings-container">
      <div className="settings-card">
        <header className="settings-header">
          <h2 className="settings-title">Profile Settings</h2>
          <p className="settings-description">
            Update your personal details, theme preference, and notifications.
          </p>
        </header>

        {submitSuccess && (
          <div
            ref={successBannerRef}
            className="success-banner"
            role="alert"
            tabIndex={-1}
            aria-live="polite"
          >
            <div className="success-message-content">
              <svg
                className="success-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z"
                  fill="currentColor"
                />
              </svg>
              <p className="success-message">Settings saved successfully!</p>
            </div>
            <button
              type="button"
              className="close-banner-btn"
              onClick={() => setSubmitSuccess(false)}
              aria-label="Dismiss success message"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M19 6.41L17.59 5 10 12.59 2.41 5 1 6.41 8.59 14 1 21.59 2.41 23 10 15.41 17.59 23 19 21.59 11.41 14z" />
              </svg>
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="settings-form" noValidate>
          {/* Full Name */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="fullName" className="form-label">
                Full Name
              </label>
            </div>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Jane Doe"
              className={`form-input ${errors.fullName ? 'input-error' : ''}`}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              required
            />
            {errors.fullName && (
              <p id="fullName-error" className="error-message" role="alert">
                <span aria-hidden="true">⚠️</span> {errors.fullName}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
            </div>
            <input
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. jane.doe@example.com"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              required
            />
            {errors.email && (
              <p id="email-error" className="error-message" role="alert">
                <span aria-hidden="true">⚠️</span> {errors.email}
              </p>
            )}
          </div>

          {/* Username */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="username" className="form-label">
                Username
              </label>
            </div>
            <input
              type="text"
              id="username"
              name="username"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. janedoe"
              className={`form-input ${errors.username ? 'input-error' : ''}`}
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? 'username-error' : undefined}
              required
            />
            {errors.username && (
              <p id="username-error" className="error-message" role="alert">
                <span aria-hidden="true">⚠️</span> {errors.username}
              </p>
            )}
          </div>

          {/* Bio */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="bio" className="form-label">
                Bio <span className="sr-only">(Optional)</span>
              </label>
              <span className={getBioCounterClass()} aria-live="polite">
                {values.bio.length}/200
              </span>
            </div>
            <textarea
              id="bio"
              name="bio"
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Tell us about yourself..."
              className={`form-textarea ${errors.bio ? 'input-error' : ''}`}
              aria-invalid={!!errors.bio}
              aria-describedby={errors.bio ? 'bio-error' : undefined}
            />
            {errors.bio && (
              <p id="bio-error" className="error-message" role="alert">
                <span aria-hidden="true">⚠️</span> {errors.bio}
              </p>
            )}
          </div>

          {/* Theme Preference */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="theme" className="form-label">
                Theme Preference
              </label>
            </div>
            <select
              id="theme"
              name="theme"
              value={values.theme}
              onChange={handleChange}
              onBlur={handleBlur}
              className="form-select"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>

          {/* Notification Preferences */}
          <fieldset className="form-fieldset">
            <legend className="form-legend">Notification Settings</legend>
            
            {/* Email Notifications */}
            <label className="checkbox-item" htmlFor="emailNotifications">
              <div className="checkbox-label-group">
                <span className="checkbox-title">Email Notifications</span>
                <span className="checkbox-desc">Receive updates, newsletters, and alerts via email.</span>
              </div>
              <input
                type="checkbox"
                id="emailNotifications"
                name="emailNotifications"
                checked={values.emailNotifications}
                onChange={handleChange}
                onBlur={handleBlur}
                className="checkbox-input"
              />
              <span className="switch-visual" aria-hidden="true" />
            </label>

            {/* Push Notifications */}
            <label className="checkbox-item" htmlFor="pushNotifications">
              <div className="checkbox-label-group">
                <span className="checkbox-title">Push Notifications</span>
                <span className="checkbox-desc">Get instant notification popups on your device.</span>
              </div>
              <input
                type="checkbox"
                id="pushNotifications"
                name="pushNotifications"
                checked={values.pushNotifications}
                onChange={handleChange}
                onBlur={handleBlur}
                className="checkbox-input"
              />
              <span className="switch-visual" aria-hidden="true" />
            </label>
          </fieldset>

          {/* Save Changes Button */}
          <div className="form-actions">
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="spinner"
                    viewBox="0 0 50 50"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <circle
                      className="spinner-circle"
                      cx="25"
                      cy="25"
                      r="20"
                      stroke="currentColor"
                      strokeWidth="5"
                    />
                  </svg>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsForm;
