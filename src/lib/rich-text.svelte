<script lang="ts">
  import { parseLinks } from './inline-links'

  interface Props {
    text: string
  }

  let { text }: Props = $props()

  let parts = $derived(parseLinks(text))
</script>

{#each parts as part}{#if part.type === 'link'}<a
      href={part.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {part.text}
    </a>{:else}{part.value}{/if}{/each}

<style>
  a {
    color: inherit;
    text-decoration: underline;
  }
</style>
