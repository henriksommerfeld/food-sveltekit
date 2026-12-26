<script lang="ts">
  import { onMount } from 'svelte'
  import Image from '../image.svelte'
  import ImageBanner from '../image-banner.svelte'
  import Ingredients from '../ingredients.svelte'
  import Instructions from '../instructions.svelte'
  import KeepAwake from '../keep-awake.svelte'
  import PageWrapper from '../page-wrapper.svelte'
  import Searchbox from '../searchbox.svelte'
  import type { PageData } from './$types'
  import { equalsIgnoreCase } from '#lib/compare.ts'
  import { loadProgress, saveProgress, type RecipeProgress } from '#lib/recipe-progress.ts'
  import { formatDuration } from '#lib/time.ts'
  import { servingsUnitFormatted } from '#lib/servings.ts'

  interface Props {
    data: PageData
  }

  let { data }: Props = $props()
  const { recipe, tags, image, banner } = $derived(data)

  const title = $derived(`${recipe.title} | ${recipe.category}`)

  let progress = $state<RecipeProgress>({ checked: new Set() })
  const servings = $derived(progress.servings ?? recipe.servings)
  const canReset = $derived(progress.checked.size > 0 || servings !== recipe.servings)
  onMount(() => (progress = loadProgress(recipe.slug)))

  function updateProgress(updated: RecipeProgress) {
    progress = updated
    saveProgress(recipe.slug, updated)
  }

  function changeServings(value: number) {
    updateProgress({
      checked: progress.checked,
      servings: value === recipe.servings ? undefined : value
    })
  }

  function toggleInstruction(id: string) {
    const checked = new Set(progress.checked)
    if (checked.has(id)) checked.delete(id)
    else checked.add(id)
    updateProgress({ checked, servings: progress.servings })
  }

  const reset = () => updateProgress({ checked: new Set() })
</script>

<svelte:head>
  <title>{title}</title>
  <meta property="og:type" content="article" />
  <meta property="og:title" content={title} />
</svelte:head>

<PageWrapper editLink={`/admin/index.html#/collections/recept/entries/${recipe.slug}`}>
  <KeepAwake />
  <div class="page">
    <ImageBanner {banner}>
      <header>
        <h1>{recipe.title}</h1>
      </header>
      <Searchbox />
    </ImageBanner>

    <article>
      <div class="article-styled">
        {#if recipe.description || recipe.tools}
          <div class="top-columns">
            {#if recipe.description}
              <p class="description">{recipe.description}</p>
            {/if}
            {#if recipe.tools}<section class="tools">
                <h2 class="tools-title">
                  <img class="tools-icon" src="/img/tools.svg" alt="tools" />Redskap
                </h2>
                <p>{recipe.tools}</p>
              </section>
            {/if}
          </div>
        {/if}
        <section class="cooking-time-and-servings">
          <div>
            <img src="/img/clock.svg" alt="cooking time" />
            <div>
              Tillagning: {formatDuration(
                0,
                recipe.timeactive.hoursactive,
                recipe.timeactive.minutesactive
              )}
            </div>
          </div>
          <div>
            <img src="/img/clock-wait.svg" alt="waiting time" />
            <div>
              Väntetid: {formatDuration(
                recipe.timepassive.dayspassive,
                recipe.timepassive.hourspassive,
                recipe.timepassive.minutespassive
              )}
            </div>
          </div>
          <div>
            <img src="/img/servings.svg" alt="servings" />
            <div>
              {recipe.servings}
              {servingsUnitFormatted(recipe.servings, recipe.servingslabel)}
            </div>
          </div>
        </section>
        <div class="columns">
          <Ingredients
            {recipe}
            {servings}
            {canReset}
            onServingsChange={changeServings}
            onReset={reset}
          />
          <div>
            <Instructions
              instructions={recipe.instructions}
              checked={progress.checked}
              onToggle={toggleInstruction}
            />
            <div class="featured-thumbnail">
              <Image
                src={image.src}
                srcset={image.srcset}
                width={image.w}
                height={image.h}
                lqip={image.lqip}
                alt=""
              />
            </div>
            <div class="prose" data-sveltekit-reload>
              <recipe.content />
            </div>
          </div>
        </div>
        {#if recipe.tags.length > 0}
          <div class="tags">
            <span></span>
            {#each recipe.tags as tag, index}
              {const slug = $derived(tags.find(t => equalsIgnoreCase(t.name, tag))?.slug)}
              {#if slug}
                <a href={`/taggar/${slug}`}>{tag}</a>{#if index + 1 < recipe.tags.length}, &nbsp{/if}
              {/if}
            {/each}
          </div>
        {/if}
      </div>
    </article>
  </div>
</PageWrapper>

<style>
  .tags {
    margin-top: var(--spacing-double);
  }
  .tags span {
    padding-right: 0.5em;
    vertical-align: top;
  }
  .tags span::before {
    content: url('/img/tag-grey500.svg');
    width: 1rem;
  }
  .featured-thumbnail {
    margin: 0;
    padding: 4px 4px 0 4px;
    box-shadow: rgba(34, 25, 25, 0.4) 0 1px 3px !important;
    background-color: #fff;
    margin-bottom: var(--spacing-section);
  }
  .page {
    width: 100%;
    padding-bottom: 5rem;
  }
  header {
    padding: 0 1rem;
  }
  h1 {
    color: white;
    text-shadow: rgba(0, 0, 0, 0.5) 0px 0px 5px;
    margin-left: 0;
    margin-bottom: 1.16rem;
    font-family: 'Domine', sans-serif;
    font-weight: 700;
    text-rendering: optimizeLegibility;
    font-size: 2rem;
    word-wrap: break-word;
    word-break: break-word;
    line-height: 1.1;
  }
  article {
    width: 100%;
    margin: 0px auto;

    @media (min-width: 1024px) {
      max-width: var(--content-max-width);
    }
  }
  .article-styled {
    padding: var(--spacing-default);
    background-color: white;

    @media (min-width: 768px) {
      padding: var(--spacing-double);
    }

    @media (min-width: 1400px) {
      transform: translateY(var(--content-offset));
      border-radius: 4px;
      box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.5);
      padding: var(--spacing-x3);
    }
  }
  .top-columns {
    display: grid;

    @media (min-width: 768px) {
      grid-template-columns: 1fr 1fr;
      grid-gap: var(--spacing-x3);
    }
  }
  .description {
    margin-bottom: 3rem;
    margin-top: 0;
    font-style: italic;
  }
  .tools-icon {
    height: 1.2em;
    margin-right: var(--spacing-half);
  }
  .tools-title {
    font-size: 1.1rem;
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    margin-bottom: 0.5rem;
  }
  .cooking-time-and-servings {
    display: grid;
    grid-gap: var(--spacing-half);
    grid-template-columns: auto;
    margin-bottom: var(--spacing-section);

    @media (min-width: 768px) {
      grid-template-columns: auto auto auto;
    }
  }
  .cooking-time-and-servings div {
    display: flex;
    align-items: center;
  }
  .cooking-time-and-servings img {
    height: 1.5em;
    margin-right: 0.5rem;
  }
  .cooking-time-and-servings img:not(:first-child) {
    margin-left: var(--spacing-default);
  }
  .columns {
    display: grid;

    @media (min-width: 768px) {
      grid-template-columns: 1fr minmax(0px, 2fr);
      gap: 3rem;
    }
  }
</style>
