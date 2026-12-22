<script lang="ts">
  import type { Ingredient } from '#lib/types.ts'
  import RichText from '#lib/rich-text.svelte'
  import { formattedQuantity, getQuantity } from '../ingredients-calculations'

  interface Props {
    ingredient: Ingredient
    defaultServings: number
    servings: number
  }

  let { ingredient, defaultServings, servings }: Props = $props()

  let calculatedIngredient = $derived(getQuantity(ingredient, defaultServings, servings))
  let formattedIngredient = $derived(formattedQuantity(calculatedIngredient))
</script>

{#if formattedIngredient}
  <li><RichText text={formattedIngredient} /></li>
{/if}

<style>
  li {
    list-style: none;
    padding-left: 0;
    align-items: baseline;
    margin-bottom: calc(1.16rem / 2);
  }
  li::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 10px;
    background-color: var(--teal400);
    border-radius: 100%;
    margin-right: var(--spacing-half);
  }
</style>
