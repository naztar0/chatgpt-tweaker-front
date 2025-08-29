<script lang="ts">
  import Button, { Label } from '@smui/button';
  import { localizeHref } from '$lib/paraglide/runtime';
  import { m } from '$lib/paraglide/messages';
  import { toParagraphs } from '$lib/utils/helpers';
  import wrench from '$lib/assets/wrench.webp';
  import FeaturesBox from './FeaturesBox.svelte';
</script>



<svelte:head>
  <title>{m.welcome_meta_title()}</title>
</svelte:head>

<div class="container">
  <div class="top">
    <h1 class="title">{m.welcome_title()}</h1>
    <h2 class="subtitle">{m.welcome_subtitle()}</h2>
  </div>
  <div class="content">
    <div class="description">
      {#each toParagraphs(m.welcome_description()) as p, i (i)}
        <p>{p}</p>
      {/each}
    </div>
    <div class="features">
      <FeaturesBox
        image=""
        title={m.welcome_standard_mode()}
        features={toParagraphs(m.welcome_standard_mode_description())}
      />
      <FeaturesBox
        image={wrench}
        title={m.welcome_diagnostic_mode()}
        features={toParagraphs(m.welcome_diagnostic_mode_description())}
      />
    </div>
  </div>
  <a href={localizeHref('/faq')}>
    <Button variant="raised">
      <Label>{m.welcome_open_faq()}</Label>
    </Button>
  </a>
</div>



<style>
  .container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 40px;

    & .top {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      text-wrap: balance;

      & .title {
        font-size: 80px;
        font-weight: 600;
        color: var(--text-color);
        margin: 24px 0;
      }

      & .subtitle {
        font-size: 24px;
        font-weight: 400;
        color: var(--secondary-text-color);
        margin-bottom: 48px;
      }
    }

    & .content {
      display: flex;
      flex-direction: row;
      gap: 60px;
      max-width: 1200px;

      & .description {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 40px;
        font-size: 20px;
        font-weight: 400;
        line-height: 2;
        color: var(--secondary-text-color);
      }

      & .features {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      @media (max-width: 900px) {
        flex-direction: column;
      }
    }
  }
</style>
