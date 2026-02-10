import * as yup from "yup";

export const createTodoSchema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().optional().default(null),
  categoryId: yup.number().positive().integer().optional().default(null),
});

export const updateTodoSchema = yup.object({
  title: yup.string().optional(),
  description: yup.string().nullable().optional(),
  completed: yup.boolean().optional(),
  categoryId: yup.number().positive().integer().nullable().optional(),
});
