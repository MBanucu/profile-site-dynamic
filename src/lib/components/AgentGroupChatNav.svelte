<script lang="ts">
  import { AGENT_GROUP_CHAT_BASE, AGENT_GROUP_CHAT_NAV } from '../agent-group-chat-nav';
  let { lang, activeSlug = '' }: { lang: string; activeSlug?: string } = $props();
  const de = $derived(lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');
</script>

<nav aria-label={de ? 'Unternavigation' : 'Sub-navigation'} class="mt-4 flex flex-wrap gap-1">
  {#each AGENT_GROUP_CHAT_NAV as item (item.slug)}
    <a
      href="{AGENT_GROUP_CHAT_BASE}{item.slug ? '/' + item.slug : ''}{suffix}"
      aria-current={activeSlug === item.slug ? 'page' : undefined}
      class="rounded-full px-3 py-1 text-sm whitespace-nowrap transition {activeSlug === item.slug
        ? 'bg-[#1f6feb] font-semibold text-white'
        : 'text-[var(--text2)] hover:bg-[var(--hover)]'}"
    >
      {de ? item.de : item.en}
    </a>
  {/each}
</nav>
