<script>
  import { theme } from '$lib/theme';
  import { searchState } from '$lib/search.svelte';

  const researchers = $derived(searchState.researchers);
  const sites = $derived(searchState.sites);
  const loading = $derived(searchState.loading);
  const error = $derived(searchState.error);
  const query = $derived(searchState.query);
</script>

<svelte:head>
  <title>Search Results | Clinical Editorial</title>
</svelte:head>

<div style="background-color: {theme.colors.background}; min-height: 100vh; font-family: {theme.fonts.body}; color: {theme.colors.onSurface};">
  <!-- TopNavBar -->
  <nav style="position: fixed; top: 0; width: 100%; z-index: 50; background-color: rgba(255, 255, 255, 0.8); backdrop-filter: blur(12px); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); display: flex; justify-content: space-between; align-items: center; px: 2rem; h: 4rem; padding: 0 2rem;">
    <div style="display: flex; align-items: center; gap: 2rem;">
      <span style="font-size: 1.25rem; font-weight: 800; font-family: {theme.fonts.headline}; letter-spacing: -0.025em; color: #0f172a;">Clinical Editorial</span>
      <div style="display: flex; gap: 1.5rem; align-items: center;">
        <a href="/#" style="color: #1d4ed8; border-bottom: 2px solid #1d4ed8; padding-bottom: 0.25rem; font-family: {theme.fonts.headline}; font-weight: 700; text-decoration: none;">Trials</a>
        <a href="/#" style="color: #64748b; font-family: {theme.fonts.headline}; font-weight: 700; text-decoration: none;">Investigators</a>
        <a href="/#" style="color: #64748b; font-family: {theme.fonts.headline}; font-weight: 700; text-decoration: none;">Sites</a>
      </div>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4n5lNqbs-bmrt0okNkGgao-lT-emHj6sHyMM-EDkXiuBxqmO14zJbKBXG-W-9mWZL3GqxnB97tUaBZf0DUmoRyMnuUU3HrsCt4210fZLgJqjpQbtsi0RyrWsM4lcOZfK42fl7mKu9EdCNU5l8CZQfR7gazc5SY2pAphlAtPPPv1Uf1gBWjHnwzqtsLtMHkglctamILbMrJAS7r0-4toUR9pnV9j0o528iHN-h_Nk04WkJP8kNJU3NeHMJQWZIaRToeVbj2I9s95H_" alt="Profile" style="width: 2rem; height: 2rem; border-radius: 50%; border: 1px solid rgba(194, 198, 212, 0.3);" />
    </div>
  </nav>

  <main style="padding-top: 6rem; padding-bottom: 3rem; padding-left: 2rem; padding-right: 2rem; max-width: 80rem; margin: 0 auto;">
    {#if loading}
      <div style="display: flex; justify-content: center; align-items: center; height: 50vh;">
        <p style="font-size: 1.5rem; font-weight: 700; color: {theme.colors.primary};">Searching...</p>
      </div>
    {:else if error}
      <div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 50vh; gap: 1rem;">
        <p style="font-size: 1.5rem; font-weight: 700; color: {theme.colors.error};">Error: {error}</p>
        <button onclick={() => window.history.back()} style="padding: 0.5rem 1rem; background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; border: none; border-radius: {theme.radius.md}; cursor: pointer;">Go Back</button>
      </div>
    {:else}
      <!-- Search Summary -->
      <section style="margin-bottom: 2.5rem;">
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div>
            <nav style="display: flex; margin-bottom: 0.5rem;">
              <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.outline}; font-weight: 500;">Search &gt; {query || 'All Results'}</span>
            </nav>
            <h1 style="font-size: 1.875rem; font-weight: 800; font-family: {theme.fonts.headline}; color: {theme.colors.onSurface}; letter-spacing: -0.025em; margin-bottom: 0.5rem;">Clinical Trial Search Results</h1>
            <p style="color: {theme.colors.onSurfaceVariant};">Showing <span style="font-weight: 700; color: {theme.colors.primary};">{researchers.length + sites.length}</span> results found.</p>
          </div>
        </div>
      </section>

      <!-- Lists Section -->
      <section style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;">
        <!-- Key Investigators -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.25rem; font-weight: 800; font-family: {theme.fonts.headline}; letter-spacing: -0.025em;">Key Investigators</h2>
            <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.primary};">Top Ranked</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            {#each researchers as res}
              <div style="background-color: {theme.colors.surfaceContainerLowest}; padding: 1rem; border-radius: {theme.radius.xl}; display: flex; align-items: center; gap: 1rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);">
                <div style="width: 3.5rem; height: 3.5rem; border-radius: 50%; background-color: {theme.colors.surfaceContainerLow}; display: flex; align-items: center; justify-content: center;">
                   <span class="material-symbols-outlined" style="font-size: 1.5rem; color: {theme.colors.outline};">person</span>
                </div>
                <div style="flex: 1;">
                  <h4 style="font-family: {theme.fonts.headline}; font-weight: 700; color: {theme.colors.onSurface};">{res.fullName}</h4>
                  <p style="font-size: 0.75rem; color: {theme.colors.onSurfaceVariant}; font-weight: 500;">{res.specialty}</p>
                </div>
                <div style="text-align: right;">
                  <span style="display: block; font-size: 0.75rem; font-weight: 700; color: {theme.colors.primary}; font-family: {theme.fonts.headline};">{res.availabilityStatus}</span>
                  <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; color: {theme.colors.outline};">Status</span>
                </div>
              </div>
            {/each}
            {#if researchers.length === 0}
              <p style="color: {theme.colors.onSurfaceVariant};">No investigators found.</p>
            {/if}
          </div>
        </div>

        <!-- Top Sites -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.25rem; font-weight: 800; font-family: {theme.fonts.headline}; letter-spacing: -0.025em;">Top Institutions</h2>
            <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #005151;">High Capacity</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            {#each sites as site}
              <div style="background-color: {theme.colors.surfaceContainerLowest}; padding: 1.25rem; border-radius: {theme.radius.xl}; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                  <div>
                    <h4 style="font-family: {theme.fonts.headline}; font-weight: 700; color: {theme.colors.onSurface};">{site.name}</h4>
                    <div style="display: flex; align-items: center; gap: 0.25rem; font-size: 0.75rem; color: {theme.colors.onSurfaceVariant};">
                      <span class="material-symbols-outlined" style="font-size: 0.875rem;">location_on</span>
                      <span>{site.city}, {site.state}</span>
                    </div>
                  </div>
                  <span style="background-color: {theme.colors.tertiaryContainer}; color: {theme.colors.onPrimary}; padding: 0.125rem 0.5rem; border-radius: {theme.radius.md}; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">{site.type}</span>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem;">
                  <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: 700; color: {theme.colors.outline}; text-transform: uppercase; margin-bottom: 0.25rem;">
                      <span>Active Trials</span>
                      <span>{site.activeTrialsCount} Trials</span>
                    </div>
                    <div style="height: 0.375rem; width: 100%; background-color: {theme.colors.surfaceContainerLow}; border-radius: 9999px; overflow: hidden;">
                      <div style="height: 100%; background-color: #005151; width: {Math.min(site.activeTrialsCount * 5, 100)}%;"></div>
                    </div>
                  </div>
                </div>
              </div>
            {/each}
            {#if sites.length === 0}
              <p style="color: {theme.colors.onSurfaceVariant};">No institutions found.</p>
            {/if}
          </div>
        </div>
      </section>
    {/if}
  </main>

  <!-- Footer -->
  <footer style="width: 100%; border-top: 1px solid #f1f5f9; background-color: #f8fafc; padding: 2rem 3rem; display: flex; flex-direction: row; justify-content: space-between; align-items: center; gap: 1rem;">
    <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b;">
      © 2024 The Clinical Editorial Precision Lab. All clinical data is peer-verified.
    </p>
    <div style="display: flex; gap: 2rem;">
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Privacy Policy</a>
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Terms of Service</a>
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Data Ethics</a>
    </div>
  </footer>
</div>
