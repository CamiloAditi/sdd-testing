import { type Researcher, type Site } from './types';

export const searchState = $state({
	researchers: [] as Researcher[],
	sites: [] as Site[],
	loading: false,
	error: null as string | null,
	query: ''
});

export async function performSearch(query: string, apiUrl: string) {
	searchState.loading = true;
	searchState.error = null;
	searchState.query = query;

	try {
		const response = await fetch(apiUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				query: `
          query Search($query: String) {
            searchSites(query: $query) {
              id
              name
              type
              city
              state
              country
              specialties
              activeTrialsCount
            }
            searchResearchers(query: $query) {
              id
              fullName
              specialty
              affiliatedSiteId
              expertiseCodes
              availabilityStatus
            }
          }
        `,
				variables: { query }
			})
		});

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const result = await response.json();

		if (result.errors) {
			throw new Error(result.errors[0].message);
		}

		searchState.sites = result.data.searchSites;
		searchState.researchers = result.data.searchResearchers;
	} catch (err: unknown) {
		searchState.error = (err as Error).message || 'An error occurred during search';
	} finally {
		searchState.loading = false;
	}
}
