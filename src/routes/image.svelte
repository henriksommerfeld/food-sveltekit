<script lang="ts">
  interface Props {
    src: string
    srcset: string
    width: number
    height: number
    lqip: string
    alt: string
  }

  let { src, srcset, width, height, lqip, alt }: Props = $props()
</script>

<img
  {src}
  {srcset}
  {width}
  {height}
  {alt}
  style="background: url({lqip}) no-repeat center/cover;"
  loading="lazy"
  decoding="async"
/>
