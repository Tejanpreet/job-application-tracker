import type {ApplicationFormValues} from "../schemas/applicationSchema";

// A saved application = the validated form values plus an id.

export type Application = ApplicationFormValues & {id : string};

