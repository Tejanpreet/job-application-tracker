import AsyncStorage from "@react-native-async-storage/async-storage";
import {STATUSES , type Status} from "../constants/statuses";
import type { Application} from "@/types/application";

const STORAGE_KEY = "applystack:applications:v1";

const TEXT_FIELDS = ["id", "company", "jobTitle", "location", "dateApplied", "salaryMin",
  "salaryMax", "interviewDate", "offerAmount", "contactEmail", "notes",
] as const;

// Storage is outside our program, so never trust its contents: check the shape.

const isApplication = (value: unknown) : value is Application => {
    if (typeof value !== "object" || value === null) {
      return false;
    }

    const item = value as Record<string , unknown>;

    return (
      TEXT_FIELDS.every((field) => typeof item[field] === "string") && 
      STATUSES.includes(item.status as Status)
    );
} 

export const loadApplications = async() : Promise<Application[]> => {
   try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw === null){
      // first launch : nothing stored yet
      return [];  
    }
    const parsed: unknown = JSON .parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isApplication) : [];
   }

   catch {
    // unreadable or corrupted data must not crash the app
    return[];
   }
}

export const saveApplications =async (applications : Application[]) : Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY , JSON.stringify(applications));
};
