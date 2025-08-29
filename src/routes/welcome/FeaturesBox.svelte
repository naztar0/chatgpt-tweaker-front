<script lang="ts">
  let { title, features, image } = $props();
</script>



<div class="box">
  <span class="title">
    {#if image}<img src={image} alt="icon" />{/if}
    {title}
  </span>
  <ul class="features">
    {#each features as feature, i (i)}
      <li>{feature}</li>
    {/each}
  </ul>
</div>



<style>
  .box {
    display: flex;
    flex-direction: column;
    padding: 24px 20px;
    background: var(--elevated-background-color);
    border-radius: 32px;
    gap: 20px;
    box-shadow: var(--elevated-box-shadow);
    position: relative;
    backdrop-filter: blur(6px);

    &::after {
      content: '';
      background-color: rgba(195, 195, 195, 0.1);
      bottom: 10px;
      filter: blur(32px);
      left: 10px;
      opacity: 0.3;
      position: absolute;
      right: 10px;
      top: 10px;
      z-index: -1;
    }

    & .title {
      width: 100%;
      text-align: center;
      font-size: 24px;
      font-weight: 600;
      color: var(--text-color);

      & img {
        width: 24px;
        height: 24px;
        vertical-align: middle;
        margin-right: 2px;
        transform-origin: 16% 16%;
        animation: twistWrenchy 4s ease-in-out infinite;
      }
    }

    & .features {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;

      & li {
        font-size: 16px;
        font-weight: 400;
        line-height: 1.5;
        color: var(--secondary-text-color);
        position: relative;
        margin-left: 20px;

        &::before {
          content: '•';
          position: absolute;
          left: -20px;
          color: var(--text-color);
          font-size: 20px;
          line-height: 1.1;
          opacity: 0.75;
        }
      }
    }
  }

  @keyframes twistWrenchy {
    0%   { transform: rotate(-8deg); }
    30%  { transform: rotate(8deg); }
    40%  { transform: rotate(-8deg); }
    70%  { transform: rotate(4deg); }
    90%  { transform: rotate(8deg); }
    100% { transform: rotate(-8deg); }
  }
</style>
