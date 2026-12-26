<script lang="ts">
  /**
   * The assistant. It cannot be closed; asking is met with a refusal.
   *
   * On the device it is a window of its own (southbag-device-session
   * assistant, kept above every app by labwc and restarted by southbag-shell).
   * In a browser the shell page draws it.
   */
  import { refusal, remark, reply } from "./remarks";

  let { standalone = false }: { standalone?: boolean } = $props();

  const INTERVAL = 20_000;

  let line = $state(remark());
  let question = $state("");
  let timer: ReturnType<typeof setInterval> | undefined;

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => (line = remark(Math.random, line)), INTERVAL);
  }

  // Anything it says in answer gets a full interval on screen.
  function say(next: string) {
    line = next;
    restart();
  }

  function ask(event: SubmitEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    question = "";
    say(reply(Math.random, line));
  }

  $effect(() => {
    restart();
    return () => clearInterval(timer);
  });
</script>

<aside class="assistant" class:standalone aria-label="Southbag Intelligence">
  <header>
    <span class="pip" aria-hidden="true"></span>
    <span class="name">Southbag Intelligence</span>
    <button type="button" onclick={() => say(refusal(Math.random, line))}>Close</button>
  </header>
  <p class="line">{line}</p>
  <form onsubmit={ask}>
    <input bind:value={question} placeholder="Ask anything" aria-label="Ask anything" autocomplete="off" maxlength="200" />
    <button type="submit">Ask</button>
  </form>
</aside>

<style>
  .assistant {
    position: fixed;
    right: 12px;
    bottom: calc(var(--panel-height) + 12px);
    z-index: var(--z-assistant);
    width: 320px;
    max-width: calc(100vw - 24px);
    height: 190px;
    display: flex;
    flex-direction: column;
    background: var(--sb-panel);
    border: 1px solid var(--sb-accent-border);
  }

  .assistant.standalone {
    inset: 0;
    width: auto;
    max-width: none;
    height: auto;
  }

  header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 6px 6px 14px;
    border-bottom: 1px solid var(--sb-border);
  }

  .pip {
    width: 9px;
    height: 9px;
    background: var(--sb-accent-text);
  }

  .name {
    flex: 1;
    font-size: var(--text-sm);
    color: var(--sb-heading);
  }

  .line {
    flex: 1;
    margin: 0;
    padding: 12px 14px;
    overflow: auto;
    font-size: var(--text-md);
    color: var(--sb-text);
  }

  form {
    display: flex;
    gap: 6px;
    padding: 0 14px 12px;
  }

  input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: var(--text-sm);
    padding: 5px 8px;
    color: var(--sb-text);
    background: var(--sb-bg);
    border: 1px solid var(--sb-border-hover);
  }

  input::placeholder {
    color: var(--sb-text-dim);
  }

  button {
    appearance: none;
    font: inherit;
    font-size: var(--text-sm);
    padding: 4px 10px;
    color: var(--sb-text);
    background: none;
    border: 1px solid transparent;
    cursor: pointer;
  }

  form button {
    border-color: var(--sb-border-hover);
  }

  button:hover {
    color: var(--sb-heading);
    background: var(--sb-card-hover);
  }
</style>
