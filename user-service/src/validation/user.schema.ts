import * as yup from "yup";

export const registerSchema = yup.object({
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  name: yup.string().required("Name is required"),
});

export const loginSchema = yup.object({
  email: yup.string().email("Invalid email format").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export const updateProfileSchema = yup.object({
  name: yup.string().optional(),
  email: yup.string().email("Invalid email format").optional(),
});
