<script lang="ts">
  import EnvPage from '../../../../lib/components/EnvPage.svelte';
  let { data } = $props();
</script>

<EnvPage env={data.env} slug={data.slug} page={data.page} lang={data.lang} />
