import type { ApplicationFormValues } from "../schemas/applicationSchema";

// Every field starts as "" (never undefined). A TextInput always works with
// strings, and a missing value would trigger Zod's default error messages.

export const EMPTY_FORM_VALUES : ApplicationFormValues = {
  company: "",
  jobTitle: "",
  location: "",
  dateApplied: "",
  status: "Applied",
  salaryMin: "",
  salaryMax: "",
  interviewDate: "",
  offerAmount: "",
  contactEmail: "",
  notes: "",
}