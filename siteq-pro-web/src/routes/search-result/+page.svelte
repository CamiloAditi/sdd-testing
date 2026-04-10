<script>
  import { theme } from '$lib/theme';

  const researchers = [
    { name: 'Dr. Elena Rodriguez', specialty: 'Hematology-Oncology', sites: 12, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCX5u1zCIvc3CxZ5HYIw9_TwVOZTrLhIWr76wpLIFOtGL39qyZPW8eDNQ-keNV6b8vMbl1sCj9khtGwzxndcBD9E49A0Cnpye2i25d1KOZldnCgfv-I8qu9Hd29l3dcORXPupWm7vtWeJQIIvPYnE98f2Fxf5owX_YWKeQa7ZDSbQdTkKdRQ6Vsb4Fe9PLTApZnosG11OverkLIzIV8yyHhVD3GpAuXjXKVVyM05BqQAxIz9lNrlbfxAlF_8zTK25mtIg48GipBIzrb' },
    { name: 'Dr. Marcus Vane', specialty: 'Molecular Immunology', sites: 9, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUyB41JA3XtqmSNamdxA98ELVo_-dp0Ng3Lte2RELo4Q_DGc1UO5USL9GIYL9owX8p4MC6Rvl6TkZU9fvVv3494-b6YlMQW5dWd596H4w_kye2xLngZzLXNPId9M8zbleGMWKZHZk_lgcbdRcRUJ8aoQ85miESfw-vMF2IkA4C-HxJqYa6r8c5LPWEja6KxeI41e43KbestSbxSi6FXWdE9rn2g-0K_Y-9HQAk2T3yHWz-E525Zi-1tjmkfqV6nevzwfs8Pv8GuK-0' },
    { name: 'Dr. Sarah Jenkins', specialty: 'Cellular Therapy', sites: 7, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTY0elWe5jlwgKi69onVoRIJSwIDVnHhPxzOB6t2aeklNNWSI3J_tJrxDAoKJqA4jg73B9p2gOtoWxpsiD0NulSpMOqlSATtAUYVPqQYN-cy7ZrHiqW6yDo7377NdLSXo8dRle6rZbINLeyWsRzDKh2JM9Z_4opoNFUO6VYaUtZBG_WfGgJtIF_wlWG8Nic6RgycmMF87jh8SDmTLVaf7BfzuQxIUDl9pbaE8EmdTnN4SPZG9JvyJHDmkt6FBxvRWvBc4eOO7xxFCR' }
  ];

  const sites = [
    { name: 'MD Anderson Cancer Center', location: 'Houston, TX', capacity: 88, level: 'Level A' },
    { name: 'Mayo Clinic Research Hub', location: 'Rochester, MN', capacity: 64, level: 'Level A+' }
  ];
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
    <!-- Search Summary -->
    <section style="margin-bottom: 2.5rem;">
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <nav style="display: flex; margin-bottom: 0.5rem;">
            <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.outline}; font-weight: 500;">Search &gt; Oncology &gt; Phase III</span>
          </nav>
          <h1 style="font-size: 1.875rem; font-weight: 800; font-family: {theme.fonts.headline}; color: {theme.colors.onSurface}; letter-spacing: -0.025em; margin-bottom: 0.5rem;">Clinical Trial Search Results</h1>
          <p style="color: {theme.colors.onSurfaceVariant};">Showing <span style="font-weight: 700; color: {theme.colors.primary};">1,248</span> active protocols across Global Research Centers.</p>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          <div style="background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; padding: 0.375rem 0.75rem; border-radius: {theme.radius.lg}; font-size: 0.875rem; font-weight: 500; display: flex; align-items: center; gap: 0.5rem;">
            <span>Phase III</span>
            <span class="material-symbols-outlined" style="font-size: 1rem;">close</span>
          </div>
          <div style="background-color: {theme.colors.secondaryContainer}; color: {theme.colors.onSecondaryContainer}; padding: 0.375rem 0.75rem; border-radius: {theme.radius.lg}; font-size: 0.875rem; font-weight: 500; display: flex; align-items: center; gap: 0.5rem;">
            <span>United States</span>
            <span class="material-symbols-outlined" style="font-size: 1rem;">close</span>
          </div>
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
              <img src={res.image} alt={res.name} style="width: 3.5rem; height: 3.5rem; border-radius: 50%; object-fit: cover;" />
              <div style="flex: 1;">
                <h4 style="font-family: {theme.fonts.headline}; font-weight: 700; color: {theme.colors.onSurface};">{res.name}</h4>
                <p style="font-size: 0.75rem; color: {theme.colors.onSurfaceVariant}; font-weight: 500;">{res.specialty}</p>
              </div>
              <div style="text-align: right;">
                <span style="display: block; font-size: 1.125rem; font-weight: 800; color: {theme.colors.primary}; font-family: {theme.fonts.headline};">{res.sites}</span>
                <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; color: {theme.colors.outline};">Active Trials</span>
              </div>
            </div>
          {/each}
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
                    <span>{site.location}</span>
                  </div>
                </div>
                <span style="background-color: {theme.colors.tertiaryContainer}; color: {theme.colors.onPrimary}; padding: 0.125rem 0.5rem; border-radius: {theme.radius.md}; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">{site.level}</span>
              </div>
              <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem;">
                <div style="flex: 1;">
                  <div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: 700; color: {theme.colors.outline}; text-transform: uppercase; margin-bottom: 0.25rem;">
                    <span>Patient Capacity</span>
                    <span>{site.capacity}% Full</span>
                  </div>
                  <div style="height: 0.375rem; width: 100%; background-color: {theme.colors.surfaceContainerLow}; border-radius: 9999px; overflow: hidden;">
                    <div style="height: 100%; background-color: #005151; width: {site.capacity}%;"></div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </section>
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
