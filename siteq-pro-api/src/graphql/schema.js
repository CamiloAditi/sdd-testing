export const typeDefs = `#graphql
  type Site {
    id: ID!
    name: String!
    type: String!
    city: String!
    state: String!
    country: String!
    specialties: [String!]!
    activeTrialsCount: Int!
  }

  type Researcher {
    id: ID!
    fullName: String!
    specialty: String!
    affiliatedSiteId: ID!
    expertiseCodes: [String!]!
    availabilityStatus: String!
  }

  type Query {
    sites: [Site!]!
    researchers: [Researcher!]!
    searchSites(query: String): [Site!]!
    searchResearchers(query: String): [Researcher!]!
  }
`;
