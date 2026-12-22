<script lang="ts">
  import Banner from './banner.svelte'
  import type { BannerImage } from '#lib/banner.ts'

  interface Props {
    banner: BannerImage
    renderHomeLink?: boolean
    children?: import('svelte').Snippet
  }

  let { banner, renderHomeLink = true, children }: Props = $props()

  let loadedSrc = $state<string>()
  const image = $derived(loadedSrc === banner.src ? banner.src : banner.lqip)

  $effect(() => {
    const src = banner.src
    const img = new Image()
    img.onload = () => (loadedSrc = src)
    img.src = src
  })
</script>

<Banner imagePath={image} {renderHomeLink}>
  {@render children?.()}
</Banner>
