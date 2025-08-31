<script lang="ts">
  import { locales, localizeHref } from '$lib/paraglide/runtime';
  import { m } from '$lib/paraglide/messages';
  import favicon from '$lib/assets/favicon.png';

	let { children } = $props();
</script>



<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="bg-1">
  <div class="bg-2">
    <div class="bg-3">
      <div class="container">
        {@render children?.()}
      </div>
      <div class="footer">
        <div class="content">
          <p>{m.footer()}</p>
        </div>
        <div class="stroke"></div>
      </div>
    </div>
  </div>
</div>
<div style="display: none">
  {#each locales as locale (locale)}
    <a href={localizeHref('/faq', { locale })} aria-label={locale}></a>
    <a href={localizeHref('/welcome', { locale })} aria-label={locale}></a>
  {/each}
</div>



<style>
  @property --breathe-y { syntax: '<length>'; inherits: false; initial-value: 75vh; }

  :global(:root) {
    --primary-color: #7877c6;
    --text-color: #262626;
    --secondary-text-color: #282a2e;
    --link-color: color-mix(in srgb, var(--primary-color), #000 25%);
    --elevated-background-color: linear-gradient(
        to bottom,
        color-mix(in srgb, var(--primary-color), transparent 85%),
        color-mix(in srgb, var(--primary-color), transparent 95%));
    --elevated-box-shadow: 0 0 18px 3px color-mix(in srgb, var(--primary-color), transparent 80%);

    --footer-height: calc(5vh + 20px + 30px); /* box-shadow + text */

    @media (prefers-color-scheme: dark) {
      --text-color: #d9d9d9;
      --secondary-text-color: #b6bed1;
      --link-color: color-mix(in srgb, var(--primary-color), #fff 25%);
      --elevated-background-color: linear-gradient(to bottom, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.07));
      --elevated-box-shadow: 0 0 18px 3px rgba(0, 0, 0, 0.3);
    }
  }

  :global(body) {
    margin: 0;
    font-family: Inter, Arial, sans-serif;

    /*noinspection CssUnusedSymbol*/
    & .mdc-icon-button__icon {
      line-height: 0;
    }
  }

  :global(h1, h2, h3, h4, h5, h6, p) {
    margin: 0;
  }

  :global(a) {
    color: var(--link-color);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  .bg-1 {
    background-image: url("src/lib/assets/hex.svg");
    background-repeat: repeat;
    background-size: 50px;
  }

  .bg-2 {
    background: radial-gradient(ellipse 85vw var(--breathe-y) at 50% -50vh, color-mix(in srgb, var(--primary-color), transparent 30%), rgba(255, 255, 255, 0));
    animation: breathe-vars 8s ease-in-out infinite;
    scrollbar-gutter: stable both-edges;
  }

  .bg-3 {
    background: radial-gradient(ellipse 85vw var(--breathe-y) at 50% 150vh, color-mix(in srgb, var(--primary-color), transparent 30%), rgba(255, 255, 255, 0));
    animation: breathe-vars 8s ease-in-out infinite;
  }

  .container {
    min-height: calc(100vh - 80px - var(--footer-height));
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px 60px;
    max-width: 1500px;
    margin: 0 auto;
  }

  .footer {
    height: var(--footer-height);
    position: relative;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    overflow: hidden;
    opacity: 0.5;

    & .content {
      font-size: 14px;
      font-weight: 300;
      color: var(--secondary-text-color);
      text-align: center;
    }

    & .stroke {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      bottom: -145vh;
      width: 150vw;
      height: 150vh;
      border-radius: 9999px;
      border: 3px solid var(--primary-color);
      box-shadow: 0 0 20px color-mix(in srgb, var(--primary-color), transparent 30%);
      animation: breathe-size 8s ease-in-out infinite;
    }
  }

  @keyframes breathe-vars {
    0%, 100% { --breathe-y: 75vh; }
    50%      { --breathe-y: 85vh; }
  }

  @keyframes breathe-size {
    0%, 100% { background-size: 100% 100%; }
    50%      { background-size: 112% 92%; }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(body)::before { animation: none; }
  }
</style>
