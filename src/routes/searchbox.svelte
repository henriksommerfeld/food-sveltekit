<script lang="ts">
  import SearchDialog from './search-dialog.svelte'
  import SearchForm from './search-form.svelte'
  import type { RecipeSearchResult } from '#lib/search.ts'
  import { searchAgainstIndex } from '#lib/search.ts'

  let searchTerm = $state('')

  let results = $state(new Array<RecipeSearchResult>())
  let termForResults = $state('')
  let searchDialog = $state<ReturnType<typeof SearchDialog>>()

  const doSearch = async () => {
    results = await searchAgainstIndex(searchTerm)
    termForResults = searchTerm
  }
</script>

<SearchForm
  onSubmit={() => {
    searchDialog?.show()
    doSearch()
  }}
  bind:searchTerm
/>
<SearchDialog
  bind:this={searchDialog}
  {results}
  bind:searchTerm
  {termForResults}
  onSubmit={() => doSearch()}
/>
