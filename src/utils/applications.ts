import type {Filter , Status} from "../constants/statuses";
import type { Application } from "@/types/application";

// Newest date applied first. Same day: the one added most recently first. 

export const sortNewestFirst = (applications: Application[]) : Application[] => {
  return [...applications].sort((a , b) => {
    if (a.dateApplied !== b.dateApplied) {
      return a.dateApplied < b.dateApplied ? 1 : -1;
    }
    return b.id.localeCompare(a.id , undefined , {numeric : true});
  });
}

export const filterByStatus = (applications : Application[] , filter : Filter) : Application[] => {
  return filter ==="All" ? applications : applications.filter((app) => app.status === filter);
}

export const countByStatus = (applications : Application[]) : Record<Status , number>  => {
  const counts : Record<Status , number> = {Applied  : 0 , Interview: 0, Offer: 0, Rejected: 0 };
  for (const app of applications) {
    counts[app.status] +=1;
   }
  return counts;
}
