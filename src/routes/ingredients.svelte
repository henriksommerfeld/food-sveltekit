<script lang="ts">
  import IngredientsGroup from './ingredients-group.svelte'
  import type { RecipeFrontmatter } from '#lib/types.ts'
  import { servingsUnitFormatted } from '#lib/servings.ts'

  interface Props {
    recipe: RecipeFrontmatter
    servings: number
    canReset: boolean
    onServingsChange: (servings: number) => void
    onReset: () => void
  }

  let { recipe, servings, canReset, onServingsChange, onReset }: Props = $props()
  const showIngredientsHeading = $derived(recipe.ingredients.ingredientsGroup.length > 1)

  function decreaseServings() {
    if (servings < 2) return
    onServingsChange(servings - 1)
  }

  function increaseServings() {
    onServingsChange(servings + 1)
  }
</script>

<section>
  <div class="heading">
    <h2>Ingredienser</h2>
    {#if canReset}
      <button
        class="reset"
        onclick={onReset}
        aria-label={`Nollställ antal ${recipe.servingslabel} och avbockade steg`}
      >
        Nollställ
      </button>
    {/if}
  </div>
  <div class="servings-adjuster">
    <button onclick={decreaseServings}>
      <img
        src={`/img/subtract.svg`}
        alt={`Minska antalet ${recipe.servingslabel} för beräkning av ingredienser`}
      />
    </button>
    {servings}
    {servingsUnitFormatted(servings, recipe.servingslabel)}
    <button onclick={increaseServings}>
      <img
        src={`/img/add.svg`}
        alt={`Öka antalet ${recipe.servingslabel} för beräkning av ingredienser`}
      />
    </button>
  </div>
  {#each recipe.ingredients.ingredientsGroup as ingredientsGroup}
    <IngredientsGroup
      group={ingredientsGroup}
      {showIngredientsHeading}
      defaultServings={recipe.servings}
      {servings}
    />
  {/each}
</section>

<style>
  section {
    margin-bottom: var(--spacing-section);
  }
  .heading {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: var(--spacing-half);
  }
  .servings-adjuster {
    display: flex;
    justify-content: space-between;
    margin-bottom: var(--spacing-default);
    border: 1px solid var(--teal500);
    background-color: var(--teal100);
    border-radius: 25px;
    padding: var(--spacing-half);
  }
  button {
    background: none;
    border: none;
    padding: 0;
    display: flex;
    cursor: pointer;
    touch-action: manipulation;
  }
  .reset {
    color: var(--lighter-text-for-white-background);
    text-decoration: underline;
  }
</style>
