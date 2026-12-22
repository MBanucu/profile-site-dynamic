<script lang="ts">
  import AgentGroupChatNav from '../../../lib/components/AgentGroupChatNav.svelte';
  import { AGENT_GROUP_CHAT_BASE } from '../../../lib/agent-group-chat-nav';
  let { children, data } = $props();
  const de = $derived(data.lang === 'de');
  const activeSlug = $derived.by(() => {
    const p = (data.pathname ?? '').replace(/\/$/, '');
    if (p === AGENT_GROUP_CHAT_BASE) return '';
    const rest = p.startsWith(AGENT_GROUP_CHAT_BASE + '/')
      ? p.slice(AGENT_GROUP_CHAT_BASE.length + 1)
      : '';
    return rest.split('/')[0] ?? '';
  });
</script>

<div class="mx-auto max-w-5xl px-4 py-6">
  <p><a href="/projects{de ? '?lang=de' : ''}" class="text-sm text-[#58a6ff] hover:underline">← {de ? 'Zurück zu Projekte' : 'Back to Projects'}</a></p>
  <AgentGroupChatNav lang={data.lang} activeSlug={activeSlug} />
  {@render children()}
</div>
