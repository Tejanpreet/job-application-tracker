"use client";

import {
  createContext , useContext , useEffect , useState , type ReactNode , 
} from "react";

import type { ApplicationFormValues } from "@/schemas/applicationSchema";

import { loadApplications , saveApplications } from "../storage/applicationStorage";

import type {Application}  from "../types/application";

type ApplicationContextValue = {
  applications : Application[];
  isLoading : boolean;
  addApplication : (values : ApplicationFormValues) => void;
  updateApplication : (id : string , values : ApplicationFormValues) => void;
  removeApplication : (id : string) => void;
  getApplication : (id : string) => Application | undefined;
};

const ApplicationsContext = createContext<ApplicationContextValue | undefined>(undefined);

export const ApplicationsProvider = ({children} : {children : ReactNode}) => {
   const [applications , setApplication] = useState<Application[]>([]);
   const [isLoading , setIsLoading] = useState(true);

  //  load once , when the app starts
  useEffect (() => {
    loadApplications().then((stored) => {
      setApplication(stored);
      setIsLoading(false);
    })
  } , []);

  // the save whenever the list changes , but never before the load has finished
  // (otherwise teh empty starting list would overwrite whatis stored).

  useEffect(()=> {
    if (isLoading) return;
    saveApplications(applications).catch((error) => 
    console.warn("Could not save applications" , error)
  );
  } , [applications , isLoading]);

  const addApplication = (values : ApplicationFormValues) => {
    const id = Date.now().toString();
    setApplication((current) => [...current , {...values , id}]);
  };

  const updateApplication = (id : string , values : ApplicationFormValues) => {
    setApplication((current) => current.map((app) => (app.id === id ? {...values , id} : app)));
  };

  const removeApplication = (id : string) => {
    setApplication((current) => current.filter((app) => app.id !== id ));
  };

  const getApplication = (id : string) => applications.find((app) => app.id === id);

  return (
    <ApplicationsContext
     value = {{applications , isLoading , addApplication , updateApplication , removeApplication ,  getApplication}}>
      {children}
     </ApplicationsContext>
  );
}

export const useApplication = ():ApplicationContextValue => {
  const context = useContext(ApplicationsContext)
  if (!context) {
    throw new Error("useApplications must be used inside <ApplicationsProvider>");
  }

  return context;
}