import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { User, Role } from "../types/user";

interface UserFormProps {
  onAdd: (user: Omit<User, 'id'>) => void;
  error?: string;
  onErrorClear?: () => void;
}

const validationSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  role: Yup.string()
    .oneOf(["Admin", "Editor", "Viewer"], "Please select a valid role")
    .required("Role is required"),
});

const UserForm: React.FC<UserFormProps> = ({ onAdd, error, onErrorClear }) => {
  const initialValues = {
    name: "",
    email: "",
    role: "Viewer" as Role,
  };

  const handleSubmit = (values: typeof initialValues, { resetForm }: any) => {
    onAdd(values);
    resetForm();
  };

  return (
    <div className="form-container">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, handleChange }) => (
          <Form className="space-y-4">
            {error && (
              <div className="error-message">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={onErrorClear}
                  className="close-button"
                  aria-label="Close error message"
                >
                  &times;
                </button>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <Field
                id="name"
                name="name"
                type="text"
                className={`form-input ${errors.name && touched.name ? 'error' : ''}`}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChange(e);
                  if (error && onErrorClear) onErrorClear();
                }}
                placeholder="Enter full name"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <Field
                id="email"
                name="email"
                type="email"
                className={`form-input ${errors.email && touched.email ? 'error' : ''}`}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  handleChange(e);
                  if (error && onErrorClear) onErrorClear();
                }}
                placeholder="Enter email address"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="role" className="form-label">
                Role
              </label>
              <Field
                as="select"
                id="role"
                name="role"
                className={`form-select ${errors.role && touched.role ? 'error' : ''}`}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                  handleChange(e);
                  if (error && onErrorClear) onErrorClear();
                }}
              >
                <option value="">Select a role</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </Field>
              <ErrorMessage
                name="role"
                component="div"
                className="error-message"
              />
            </div>

            <button type="submit" className="submit-button">
              Add User
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default UserForm;
