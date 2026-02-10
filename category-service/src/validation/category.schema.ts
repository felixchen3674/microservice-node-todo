import * as yup from "yup";

export const createCategorySchema = yup.object({
  name: yup.string().required("Name is required"),
  description: yup.string().optional().default(null),
});

export const updateCategorySchema = yup.object({
  name: yup.string().optional(),
  description: yup.string().nullable().optional(),
});
