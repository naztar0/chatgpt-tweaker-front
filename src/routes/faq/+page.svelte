<script lang="ts">
  import Accordion, { Panel, Header, Content } from '@smui-extra/accordion';
  import IconButton, { Icon } from '@smui/icon-button';

  import { m } from '$lib/paraglide/messages';
  import { EMAIL } from '$lib/config';
  import { toParagraphs } from '$lib/utils/helpers';
  import logo from '$lib/assets/logo.png';
  import ArrowDown from '$lib/assets/icons/keyboard_arrow_down.svelte';

  const contents = [
    [m.faq_q_64edd8(), m.faq_a_64edd8()],
    [m.faq_q_7ed0eb(), m.faq_a_7ed0eb()],
    [m.faq_q_3d49e4(), m.faq_a_3d49e4()],
    [m.faq_q_443040(), m.faq_a_443040()],
    [m.faq_q_e0f137(), m.faq_a_e0f137()],
    [m.faq_q_094ad0(), m.faq_a_094ad0()],
    [m.faq_q_53124e(), m.faq_a_53124e()],
    [m.faq_q_c3c970(), m.faq_a_c3c970()],
    [m.faq_q_431c7e(), m.faq_a_431c7e()],
    [m.faq_q_73d8cc(), m.faq_a_73d8cc()],
    [m.faq_q_c0d97a(), m.faq_a_c0d97a()],
  ];

  const panelOpen = $state(contents.keys().map(() => false).toArray());
</script>



<svelte:head>
  <title>{m.faq_meta_title()}</title>
</svelte:head>

<div class="container">
  <div class="header">
    <div class="logo">
      <img class="main" src={logo} alt="logo" />
      <img class="sec" src={logo} alt="logo" />
    </div>
    <h1 class="title">{m.faq_title()}</h1>
  </div>
  <Accordion>
    {#each contents as content, i (i)}
      <Panel bind:open={panelOpen[i]}>
        <Header>
          {content[0]}
          {#snippet icon()}
            <IconButton toggle pressed={panelOpen[i]}>
              <Icon on style="rotate: 180deg"><ArrowDown /></Icon>
              <Icon><ArrowDown /></Icon>
            </IconButton>
          {/snippet}
        </Header>
        <Content>
          {#each toParagraphs(content[1]) as p, i (i)}
            <p>{p}</p>
          {/each}
        </Content>
      </Panel>
    {/each}
  </Accordion>
  <div class="footer">
    {@html m.faq_contact({ email: `<a href="mailto:${EMAIL}">${EMAIL}</a>` })}
  </div>
</div>



<style>
  .container {
    max-width: 960px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3rem;

    & .header {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;

      & .logo {
        position: relative;

        & .main {
          width: 100px;
          animation: spin 2s ease-out 1;
        }

        & .sec {
          width: 70px;
          position: absolute;
          top: -18px;
          right: -50px;
          animation: spin-enter 2s ease-out 1;
          opacity: 0;
          filter: hue-rotate(130deg) saturate(1.5);
        }
      }
    }

    & .footer {
      font-size: 1rem;
    }
  }

  @keyframes spin {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(1080deg); }
  }
  @keyframes spin-enter {
    0%   {
      transform: rotate(0deg);
      opacity: 0;
    }
    50% { opacity: 1; }
    90% { opacity: 1; }
    100% {
      transform: rotate(-1080deg);
      opacity: 0;
    }
  }
</style>
