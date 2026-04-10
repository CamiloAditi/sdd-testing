import { sites, researchers } from '../data/mock.js';

export const resolvers = {
  Query: {
    sites: () => sites,
    researchers: () => researchers,
    searchSites: (_, { query }) => {
      if (!query) return sites;
      const lowerQuery = query.toLowerCase();
      return sites.filter(s => 
        s.name.toLowerCase().includes(lowerQuery) || 
        s.city.toLowerCase().includes(lowerQuery) ||
        s.specialties.some(spec => spec.toLowerCase().includes(lowerQuery))
      );
    },
    searchResearchers: (_, { query }) => {
      if (!query) return researchers;
      const lowerQuery = query.toLowerCase();
      return researchers.filter(r => 
        r.fullName.toLowerCase().includes(lowerQuery) || 
        r.specialty.toLowerCase().includes(lowerQuery)
      );
    }
  }
};
