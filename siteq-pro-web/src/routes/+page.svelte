<script>
  import { theme } from '$lib/theme';
</script>

<svelte:head>
  <title>Login | Clinical Editorial Precision Lab</title>
</svelte:head>

<div style="background-color: {theme.colors.background}; background-image: radial-gradient(at 0% 0%, rgba(0, 71, 141, 0.03) 0, transparent 50%), radial-gradient(at 100% 100%, rgba(0, 81, 81, 0.05) 0, transparent 50%); min-height: 100vh; display: flex; flex-direction: column; font-family: {theme.fonts.body}; color: {theme.colors.onSurface};">
  
  <main style="flex-grow: 1; display: flex; align-items: center; justify-content: center; padding: {theme.spacing.xl};">
    <div style="width: 100%; max-width: 1024px; display: flex; background-color: {theme.colors.surfaceContainerLowest}; border-radius: {theme.radius.xl}; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); overflow: hidden; flex-direction: row;">
      
      <!-- Left Side: Editorial Content -->
      <div style="display: flex; flex-direction: column; justify-content: space-between; padding: {theme.spacing.xxl}; width: 50%; background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; position: relative; overflow: hidden;">
        <div style="z-index: 10;">
          <div style="display: flex; align-items: center; gap: {theme.spacing.sm}; margin-bottom: {theme.spacing.xl};">
            <span class="material-symbols-outlined" style="font-size: 2rem; font-variation-settings: 'FILL' 1;">science</span>
            <span style="font-family: {theme.fonts.headline}; font-weight: 800; font-size: 1.5rem; letter-spacing: -0.05em;">Clinical Nexus</span>
          </div>
          <h1 style="font-family: {theme.fonts.headline}; font-size: 2.25rem; font-weight: 700; line-height: 1.2; margin-bottom: {theme.spacing.lg};">
            Advancing Medicine <br/>Through <span style="color: {theme.colors.primaryFixedDim};">Precision Data.</span>
          </h1>
          <p style="color: rgba(200, 218, 255, 0.9); font-size: 1.125rem; max-width: 20rem; font-weight: 300; line-height: 1.6;">
            Secure access to the world's most comprehensive clinical editorial engine. Verified by peer research.
          </p>
        </div>
        
        <div style="z-index: 10; margin-top: auto;">
          <div style="display: flex; align-items: center; gap: {theme.spacing.md}; padding: {theme.spacing.md}; border-radius: {theme.radius.lg}; background-color: rgba(255, 255, 255, 0.1); backdrop-filter: blur(4px); border: 1px solid rgba(255, 255, 255, 0.1);">
            <div style="display: flex; margin-left: -0.5rem;">
              <img style="width: 2rem; height: 2rem; border-radius: 50%; border: 2px solid {theme.colors.primary}; object-fit: cover; margin-left: 0.5rem;" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4xm4oVZtup8BVYGq9xoIDT4_mhmkkKPJRYjYfg6OsB9eWq7Ich2cakRoVUBeQJ1CYUH6LDfGEFqjK-PnZnuB-cj9-7ZB4GhsnX7cfMlc-GHA9ISt4XoY1D8ZJD0Rn9vZ33_DmGcV1iih8CH5-HC538GP7VHv7O188-iW8XoUoifMSlJaEFwVvbh6X47_4vmfZvQO6tNG0XwxFVOSRvklfbh_AwHsGlSlFc14xEr_dLLxhDy5sWZ1pDiGS1Q2N2m94eIc7IYlZmo0O" alt="Researcher 1"/>
              <img style="width: 2rem; height: 2rem; border-radius: 50%; border: 2px solid {theme.colors.primary}; object-fit: cover; margin-left: -0.5rem;" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbW4rApfrjGcvpgVKRkNO3nvFA-er4XJMNItvFMv1MgZQuFhzdKG84MkrhkTYRbI2P6bNhc0qDWnovcA3NVAL1RcN4kGMEyO_ip4XZU8vg44Cw4bRkpjUCbYVHauIsjy-p93HDSWBVdo7OFq1Cfs1tg5E4GO0YQJDizrhe3-kqiUH1URdqLy9ObPRyIFcoQsQ2Knm4K-skB0dNRrCfCRz_mwB5d7x3F93rqReG4xsoYUc0up4ALqjeJQ7mwfTpxjaRpoK_OrKXzBon" alt="Researcher 2"/>
            </div>
            <p style="font-size: 0.75rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.1em; color: {theme.colors.primaryFixedDim};">
              Trusted by 14k+ Researchers
            </p>
          </div>
        </div>

        <!-- Decoration -->
        <div style="position: absolute; bottom: -5rem; right: -5rem; width: 20rem; height: 20rem; background-color: {theme.colors.tertiary}; border-radius: 50%; opacity: 0.2; filter: blur(48px);"></div>
      </div>

      <!-- Right Side: Login Form -->
      <div style="width: 50%; padding: 4rem; display: flex; flex-direction: column; justify-content: center;">
        <div style="margin-bottom: 2.5rem;">
          <h2 style="font-family: {theme.fonts.headline}; font-size: 1.5rem; font-weight: 700; color: {theme.colors.onSurface};">Portal Sign-in</h2>
          <p style="color: {theme.colors.onSurfaceVariant}; margin-top: 0.5rem;">Welcome back to the Precision Lab environment.</p>
        </div>

        <form style="display: flex; flex-direction: column; gap: 1.25rem;">
          <div>
            <label style="display: block; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: {theme.colors.outline}; margin-bottom: 0.5rem; margin-left: 0.25rem;" for="email">Professional Email</label>
            <div style="position: relative;">
              <span class="material-symbols-outlined" style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: {theme.colors.outline}; font-size: 1.25rem;">mail</span>
              <input style="width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; background-color: {theme.colors.surfaceContainerLow}; border-radius: {theme.radius.lg}; border: none; font-size: 1rem;" id="email" type="email" placeholder="researcher@institution.org" />
            </div>
          </div>

          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem; margin-left: 0.25rem;">
              <label style="display: block; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: {theme.colors.outline};" for="password">Access Key</label>
              <a style="font-size: 0.75rem; font-weight: 600; color: {theme.colors.primary}; text-decoration: none;" href="/#">Forgot key?</a>
            </div>
            <div style="position: relative;">
              <span class="material-symbols-outlined" style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: {theme.colors.outline}; font-size: 1.25rem;">lock</span>
              <input style="width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; background-color: {theme.colors.surfaceContainerLow}; border-radius: {theme.radius.lg}; border: none; font-size: 1rem;" id="password" type="password" placeholder="••••••••••••" />
            </div>
          </div>

          <button style="width: 100%; background-color: {theme.colors.primary}; color: {theme.colors.onPrimary}; padding: 1rem; border-radius: {theme.radius.lg}; font-weight: 700; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-top: 1rem; box-shadow: 0 10px 15px -3px rgba(0, 71, 141, 0.1);" type="submit">
            <span class="material-symbols-outlined" style="font-size: 1.25rem;">login</span>
            Authorized Entry
          </button>
        </form>

        <div style="position: relative; margin: 2.5rem 0;">
          <div style="position: absolute; inset: 0; display: flex; align-items: center;">
            <div style="width: 100%; border-top: 1px solid rgba(194, 198, 212, 0.3);"></div>
          </div>
          <div style="position: relative; display: flex; justify-content: center; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; background-color: {theme.colors.surfaceContainerLowest}; padding: 0 1rem; color: {theme.colors.outline}; font-weight: 500;">
            Secure Authentication Methods
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          <button style="display: flex; align-items: center; justify-content: center; gap: 0.75rem; width: 100%; padding: 0.75rem; background-color: {theme.colors.surfaceContainerLow}; color: {theme.colors.onSurface}; font-weight: 500; border-radius: {theme.radius.lg}; border: 1px solid rgba(194, 198, 212, 0.2); cursor: pointer;">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA90ZmAaYRYv6tRDuMSL6ldQlwu6fV0z_WyxMqWzJyAQPHhTAfcrbAgZDjhByY_xz9VKbzylyyuRnxk7kZVz-PebnNG4_uRDRgIyrl6YzADBidbRckkQ5DyNcjIot3qcrDUHOgn3Q5fl7MuppdjR3NJGlCXof6igHzEWwnr-NgGd-rUX0K_Fuuk-ZXZvSwA9vgHOInkF8AKAmP2kYv7kpaMXia2yPtYI8TGnwCm5lBX8TUpsm5Zpg6ubEQqSPIY9bqGoLRgzPDQHZoR" alt="Google" style="width: 1.25rem; height: 1.25rem;"/>
            Log in with Google Workspace
          </button>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
            <button style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem; background-color: {theme.colors.surfaceContainerLow}; color: {theme.colors.onSurface}; font-weight: 500; border-radius: {theme.radius.lg}; border: 1px solid rgba(194, 198, 212, 0.2); cursor: pointer;">
              <span class="material-symbols-outlined" style="color: #2563eb;">domain</span>
              SSO
            </button>
            <button style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.75rem; background-color: {theme.colors.surfaceContainerLow}; color: {theme.colors.onSurface}; font-weight: 500; border-radius: {theme.radius.lg}; border: 1px solid rgba(194, 198, 212, 0.2); cursor: pointer;">
              <span class="material-symbols-outlined" style="color: #334155;">shield</span>
              Microsoft
            </button>
          </div>
        </div>

        <p style="text-align: center; margin-top: 3rem; font-size: 0.875rem; color: {theme.colors.onSurfaceVariant}; font-weight: 500;">
          New to the Editorial Lab? 
          <a style="color: {theme.colors.primary}; font-weight: 700; text-decoration: none;" href="/#">Request Investigator Access</a>
        </p>
      </div>
    </div>
  </main>

  <footer style="width: 100%; border-top: 1px solid #f1f5f9; background-color: #f8fafc; padding: 2rem 3rem; display: flex; flex-direction: row; justify-content: space-between; align-items: center; gap: 1rem;">
    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b;">
      © 2024 The Clinical Editorial Precision Lab. All clinical data is peer-verified.
    </div>
    <div style="display: flex; gap: 2rem;">
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Privacy Policy</a>
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Terms of Service</a>
      <a style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #94a3b8; text-decoration: none;" href="/#">Data Ethics</a>
    </div>
  </footer>
</div>
