<script lang="ts">
  import type { Recipe } from '#lib/types.ts'
  import CheckableInstruction from './checkable-instruction.svelte'

  interface Props {
    instructions: Recipe['instructions']
    checked: Set<string>
    onToggle: (id: string) => void
  }

  let { instructions, checked, onToggle }: Props = $props()
  const instructionsCount = $derived(instructions?.instructionsGroup?.length || 0)
  const showHeading = $derived(instructionsCount > 1)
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
            onToggle={() => onToggle(id)}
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
