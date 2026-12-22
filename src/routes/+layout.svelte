<script lang="ts">
  import '../app.css'
  import '../typography.css'
  interface Props {
    children?: import('svelte').Snippet
  }

  let { children }: Props = $props()

  const cssClass = 'keyboard-navigation'

  function keyDownHandler(evt: KeyboardEvent) {
    if ((evt && evt.key === 'Tab') || evt.key === 'Enter') {
      window.document.body.classList.add(cssClass)
    }
  }

  function clickHandler() {
    window.document.body.classList.remove(cssClass)
  }
</script>

<svelte:window onkeydown={keyDownHandler} onclick={clickHandler} />

<svelte:head>
  <script async src="/sw.js"></script>
</svelte:head>
{@render children?.()}
