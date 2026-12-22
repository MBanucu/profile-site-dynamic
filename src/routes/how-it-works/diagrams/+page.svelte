<script lang="ts">
  import EnvPage from '../../../lib/components/EnvPage.svelte';
  let { data } = $props();
</script>

<EnvPage
  env="site"
  slug="diagrams"
  page={data.page}
  lang={data.lang}
  backHref="/how-it-works"
  backEn="Back to How this site works"
  backDe="Zurück zu So funktioniert diese Seite"
  basePath="/how-it-works"
/>
