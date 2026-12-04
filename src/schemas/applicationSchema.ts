import { z } from "zod";
import { STATUSES } from "../constants/statuses";
import { getTodayDate  , isDateReal } from "../utils/dates";

// reusable building block

const requiredText = (message : string) => {
 return  z.string(message).trim().min(1, message);
}

const digitsOnly = (message : string) => {
 return  z.string().trim().regex(/^\d*$/ , message);
}

// Empty is allowed here ; "required" is added where needed.

const dateText = z
                 .string()
                 .trim()
                 .regex(/^(\d{4}-\d{2}-\d{2})?$/, "Use the format YYYY-MM-DD, for example 2026-11-20")
                 .refine((value) => value === "" || isDateReal(value) ,
                  "That date does not exist on the calendar. Check the MONTH and the day " );

const isWhole = (value : string) => {
  return /^\d+$/.test(value);
}

// the field-level schema

export const applicationSchema = z.object({
  company: requiredText("Enter the company name"),
  jobTitle: requiredText("Enter the job title"),
  location: requiredText('Enter a city, or type "Remote"'), 
  dateApplied: dateText.min(1, "Enter the date you applied, as YYYY-MM-DD"),
  status: z.enum(STATUSES, "Choose one of the four statuses"),
  salaryMin: digitsOnly("Numbers only: no $, commas or decimals"),
  salaryMax: digitsOnly("Numbers only: no $, commas or decimals"),
  interviewDate: dateText,
  offerAmount: digitsOnly("Whole numbers only: no $, commas or decimals"),
  contactEmail: z
    .email("Enter a valid email like name@example.com, or leave it empty")
    .or(z.literal("")),
  notes: z.string().max(500, "Notes can be at most 500 characters. Please shorten them"),
})
// condition 1 : date cannot be in the future
.refine (
  (date) =>  !isDateReal(date.dateApplied) || date.dateApplied <= getTodayDate() , {
    message: "The date applied cannot be in the future. Use today's date or earlier",
    path: ["dateApplied"],
  }
)
// condition 2 : maximum salary must be at least the minimum
.refine(
  (date) => !(isWhole(date.salaryMin) && isWhole(date.salaryMax)) || Number(date.salaryMax) >= Number(date.salaryMin) , 
  {
    message : "The maximum salary must be the same as or higher than the minimum salary",
    path : ["salaryMax"]
  }
)
// condition 3 : Interview status needs an interview date 
.refine(
  (date) => date.status !== "Interview" || date.interviewDate !== "", {
    message : "Enter the interview date , because the status is interview",
    path: ["interviewDate"],
  }
)
// condition 4 : interview date must be on or after the date applied 
.refine (
  (date) => !(isDateReal(date.interviewDate) && isDateReal(date.dateApplied)) || date.interviewDate >= date.dateApplied, {
    message: "The interview date must be on  or after the date you applied",
    path: ["interview"],
  }
)
// condition 5 : offer status needs an offer amount
.refine(
  (date) => date.status !== "Offer" || date.offerAmount !== "" , {
    message: "Enter the offer amount as a whole number, because the status is Offer",
    path: ["offerAmount"],
  } 
)
// condition 6 : offer amount must be empty unless the status is Offer
.refine(
  (date) => date.status === "Offer" || date.offerAmount === "" , {
    message: "Clear the offer amount. It can only be filled in when the status is Offer",
    path: ["offerAmount"],
  }
);

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

