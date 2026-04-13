export interface Researcher {
  id: string;
  fullName: string;
  specialty: string;
  affiliatedSiteId: string;
  expertiseCodes: string[];
  availabilityStatus: string;
}

export interface Site {
  id: string;
  name: string;
  type: string;
  city: string;
  state: string;
  country: string;
  specialties: string[];
  activeTrialsCount: number;
}

export interface SearchState {
  researchers: Researcher[];
  sites: Site[];
  loading: boolean;
  error: string | null;
  query: string;
}
