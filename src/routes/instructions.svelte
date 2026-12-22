<script lang="ts">
  import { onMount } from 'svelte'
  import type { Recipe } from '#lib/types.ts'
  import { loadChecked, saveChecked } from '#lib/checked-instructions.ts'
  import CheckableInstruction from './checkable-instruction.svelte'

  interface Props {
    instructions: Recipe['instructions']
    slug: string
  }

  let { instructions, slug }: Props = $props()
  const instructionsCount = $derived(instructions?.instructionsGroup?.length || 0)
  const showHeading = $derived(instructionsCount > 1)

  let checked = $state(new Set<string>())
  onMount(() => (checked = loadChecked(slug)))

  const toggle = (id: string) => {
    checked = new Set(checked)
    if (checked.has(id)) checked.delete(id)
    else checked.add(id)
    saveChecked(slug, checked)
  }
</script>

{#if instructionsCount > 0}
  <section>
    <h2>Gör så här</h2>
    {#each instructions.instructionsGroup as group, groupIndex}
      {#if showHeading}<h3>{group.name}</h3>{/if}
      <ol>
        {#each group.instructions as instruction, instructionIndex}
          {const id = $derived(`${groupIndex}-${instructionIndex}`)}
          <CheckableInstruction
            {instruction}
            isChecked={checked.has(id)}
            onToggle={() => toggle(id)}
          />
        {/each}
      </ol>
    {/each}
  </section>
{/if}

<style>
  section {
    margin-bottom: var(--spacing-section);
  }
  ol {
    margin-left: 0;
  }
</style>
