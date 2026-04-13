<script>
  import { theme } from '$lib/theme';
  import { performSearch } from '$lib/search.svelte';
  import { goto } from '$app/navigation';
  import { env } from '$env/dynamic/public';

  let searchQuery = $state('');

  async function handleSearch() {
    const apiUrl = env.PUBLIC_API_URL || 'http://localhost:4000/graphql';
    await performSearch(searchQuery, apiUrl);
    goto('/search-result');
  }
</script>

<svelte:head>
  <title>Clinical Editorial | Precision Search</title>
</svelte:head>

<div style="background-color: {theme.colors.background}; min-height: 100vh; font-family: {theme.fonts.body}; color: {theme.colors.onSurface};">
  <!-- TopNavBar -->
  <header style="position: fixed; top: 0; width: 100%; z-index: 50; background-color: rgba(255, 255, 255, 0.8); backdrop-filter: blur(12px); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05); height: 4rem; display: flex; justify-content: space-between; align-items: center; padding: 0 2rem;">
    <div style="display: flex; align-items: center; gap: 2rem;">
      <span style="font-size: 1.25rem; font-weight: 800; font-family: {theme.fonts.headline}; letter-spacing: -0.025em; color: #0f172a;">Clinical Editorial</span>
      <nav style="display: flex; align-items: center; gap: 1.5rem;">
        <a href="/#" style="font-family: {theme.fonts.headline}; font-weight: 700; color: #1d4ed8; border-bottom: 2px solid #1d4ed8; padding-bottom: 0.25rem; text-decoration: none;">Trials</a>
        <a href="/#" style="font-family: {theme.fonts.headline}; font-weight: 700; color: #64748b; text-decoration: none;">Investigators</a>
        <a href="/#" style="font-family: {theme.fonts.headline}; font-weight: 700; color: #64748b; text-decoration: none;">Sites</a>
      </nav>
    </div>
    <div style="display: flex; align-items: center; gap: 1rem;">
      <button style="padding: 0.5rem; background: none; border: none; cursor: pointer; color: {theme.colors.onSurfaceVariant};">
        <span class="material-symbols-outlined">notifications</span>
      </button>
      <div style="width: 2rem; height: 2rem; border-radius: 50%; overflow: hidden; border: 2px solid {theme.colors.surfaceContainerLow};">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhBwzhPIMNTk2LALh319yqrLmSMUoWhGhQ-Qi3uujCW8N4LaQ5f5f1jqce-3d5Mgg1ra3tTWXs5TGMk1ZXoX91irZNRKezMYg7VI7EoAbbTyFsNGNHrPi8eaVoCkgYmX6ffjozgMgkvmcXLCyHyt56Q5SD5SIsNqG-PrTu2glN5uE8B0wfhQ2j0rgmBgOjh06Dhl6SP_rCwgAA1pcha8P3ThYLTRYMu_sPXIFKwRO1KxlANJrBvn0Bq_XnBFbxXCaCQ7TPlSMWuh6S" alt="Profile" style="width: 100%; height: 100%; object-fit: cover;" />
      </div>
    </div>
  </header>

  <div style="display: flex; padding-top: 4rem;">
    <!-- SideNavBar -->
    <aside style="position: fixed; left: 0; top: 4rem; height: calc(100vh - 4rem); width: 16rem; background-color: #f8fafc; border-right: 1px solid #e2e8f0; padding: 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
      <div style="margin-bottom: 1.5rem; padding: 0 0.5rem;">
        <h2 style="font-family: {theme.fonts.headline}; font-size: 1.125rem; font-weight: 700;">Search Filters</h2>
        <p style="font-size: 0.75rem; color: {theme.colors.onSurfaceVariant}; font-weight: 500; opacity: 0.7;">Refine Clinical Data</p>
      </div>
      
      <button style="width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0.75rem; font-size: 0.875rem; font-weight: 500; background-color: #eff6ff; color: #1d4ed8; border: none; border-radius: {theme.radius.lg}; cursor: pointer; text-align: left;">
        <span class="material-symbols-outlined" style="font-size: 1.25rem;">public</span>
        Geography
      </button>
      <button style="width: 100%; display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0.75rem; font-size: 0.875rem; font-weight: 500; background: none; color: #475569; border: none; border-radius: {theme.radius.lg}; cursor: pointer; text-align: left;">
        <span class="material-symbols-outlined" style="font-size: 1.25rem;">science</span>
        Trial Phase
      </button>

      <button style="margin-top: 1rem; background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; padding: 0.625rem; border-radius: {theme.radius.md}; font-weight: 700; border: none; font-size: 0.875rem; cursor: pointer;">
        Apply Filters
      </button>
    </aside>

    <!-- Main Content -->
    <main style="flex: 1; margin-left: 16rem; padding: 3rem 5rem; display: flex; flex-direction: column; align-items: center;">
      <!-- Hero Search Area -->
      <section style="width: 100%; max-width: 56rem; text-align: center; margin-bottom: 5rem;">
        <h1 style="font-family: {theme.fonts.headline}; font-size: 3.5rem; font-weight: 800; letter-spacing: -0.025em; line-height: 1.1; margin-bottom: 1rem;">
          Peer-Verified Clinical <span style="color: {theme.colors.primary}; font-style: italic;">Intelligence</span>
        </h1>
        <p style="font-size: 1.125rem; color: {theme.colors.onSurfaceVariant}; max-width: 42rem; margin: 0 auto 3rem auto;">
          Access the world's most comprehensive repository of clinical trial data, mapped for researchers and clinical operators.
        </p>

        <!-- Search Bar -->
        <div style="position: relative; max-width: 42rem; margin: 0 auto;">
          <div style="position: absolute; inset: 0; background-color: rgba(0, 71, 141, 0.05); filter: blur(24px); border-radius: 9999px;"></div>
          <div style="position: relative; display: flex; align-items: center; background-color: {theme.colors.surfaceContainerLowest}; border-radius: 9999px; padding: 1rem 1.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);">
            <span class="material-symbols-outlined" style="color: {theme.colors.outline}; font-size: 1.5rem; margin-right: 1rem;">search</span>
            <input 
              bind:value={searchQuery}
              onkeydown={(e) => e.key === 'Enter' && handleSearch()}
              style="flex: 1; background: transparent; border: none; outline: none; font-size: 1.25rem; font-family: {theme.fonts.body};" 
              placeholder="Search for trials, conditions, or investigators..." 
              type="text" 
            />
            <button 
              onclick={handleSearch}
              style="background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; padding: 0.625rem 1.5rem; border-radius: 9999px; font-weight: 700; border: none; font-size: 0.875rem; cursor: pointer; margin-left: 1rem;"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      <!-- Dashboard Grid -->
      <section style="width: 100%; max-width: 80rem; display: grid; grid-template-columns: repeat(12, 1fr); gap: 2rem;">
        <!-- Stats Card -->
        <div style="grid-column: span 8; background-color: {theme.colors.surfaceContainerLowest}; border-radius: {theme.radius.xl}; padding: 2rem; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
            <div>
              <h3 style="font-family: {theme.fonts.headline}; font-size: 1.25rem; font-weight: 700;">Trending Search Insights</h3>
              <p style="font-size: 0.875rem; color: {theme.colors.onSurfaceVariant};">Real-time analysis of global clinical queries</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
            <div style="padding: 1.5rem; background-color: {theme.colors.surfaceContainerLow}; border-radius: {theme.radius.xl};">
              <p style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.outline}; margin-bottom: 0.5rem;">Active Trials</p>
              <p style="font-family: {theme.fonts.headline}; font-size: 1.875rem; font-weight: 800; color: {theme.colors.primary};">12.4k</p>
            </div>
            <div style="padding: 1.5rem; background-color: {theme.colors.surfaceContainerLow}; border-radius: {theme.radius.xl};">
              <p style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.outline}; margin-bottom: 0.5rem;">Verified Sites</p>
              <p style="font-family: {theme.fonts.headline}; font-size: 1.875rem; font-weight: 800; color: {theme.colors.primary};">8.9k</p>
            </div>
            <div style="padding: 1.5rem; background-color: {theme.colors.surfaceContainerLow}; border-radius: {theme.radius.xl};">
              <p style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.outline}; margin-bottom: 0.5rem;">Data Points</p>
              <p style="font-family: {theme.fonts.headline}; font-size: 1.875rem; font-weight: 800; color: {theme.colors.primary};">45M</p>
            </div>
          </div>
        </div>

        <!-- Promo Card -->
        <div style="grid-column: span 4; background-color: {theme.colors.primary}; padding: 2rem; border-radius: {theme.radius.xl}; color: {theme.colors.onPrimary}; display: flex; flex-direction: column; justify-content: space-between;">
          <div>
            <div style="width: 3rem; height: 3rem; background-color: rgba(255, 255, 255, 0.1); border-radius: {theme.radius.lg}; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
              <span class="material-symbols-outlined" style="color: white;">bolt</span>
            </div>
            <h3 style="font-family: {theme.fonts.headline}; font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Precision Analytics</h3>
            <p style="font-size: 0.875rem; line-height: 1.6; opacity: 0.9; margin-bottom: 1.5rem;">
              Deploy advanced ML models to predict trial outcomes and recruitment speed based on historical site performance.
            </p>
          </div>
          <button style="width: 100%; background-color: white; color: {theme.colors.primary}; padding: 0.75rem; border-radius: {theme.radius.md}; font-weight: 700; border: none; font-size: 0.875rem; cursor: pointer;">
            Launch Lab Tool
          </button>
        </div>
      </section>
    </main>
  </div>
</div>
