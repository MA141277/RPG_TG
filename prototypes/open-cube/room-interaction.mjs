import { renderDialogueTypewriterLines } from '../../src/ui/dialogue-typewriter.ts';
import { syncDialogueTypewriterRuntime } from '../../src/ui/components/dialogue/dialogue-typewriter-runtime.ts';

const CHAT_IDLE_MS = 5000;
const DIALOGUE_CHARACTER_MS = 100;
const LINES = ['妈妈', '今天要去哪里冒险？'];

export function setupRoomInteraction(frame, overlay, dialog, onDialogueOpen) {
  const chat = overlay.querySelector('.room-chat-button');
  const rippleTemplate = overlay.querySelector('#room-ripple-template');
  const dialogueText = dialog.querySelector('.room-dialogue__text');
  const synth = globalThis.TalkingSynth;
  const voice = synth?.createPlayer();
  let idleTimer;
  let lastAnchor = null;
  let chatAwake = false;
  let lineIndex = 0;
  let typewriter;

  function syncChat() {
    const visible = chatAwake && lastAnchor !== null && !dialog.open;
    chat.classList.toggle('is-visible', visible);
    chat.inert = !visible;
  }

  function dismissChat() {
    clearTimeout(idleTimer);
    chatAwake = false;
    syncChat();
  }

  function tap(clientX, clientY) {
    const rect = frame.getBoundingClientRect();
    const ripple = rippleTemplate.content.firstElementChild.cloneNode(true);
    ripple.style.left = `${clientX - rect.left}px`;
    ripple.style.top = `${clientY - rect.top}px`;
    ripple.addEventListener('animationend', (event) => {
      if (event.target === ripple) ripple.remove();
    });
    overlay.append(ripple);
    clearTimeout(idleTimer);
    chatAwake = true;
    syncChat();
    idleTimer = setTimeout(dismissChat, CHAT_IDLE_MS);
  }

  function setAnchor(anchor) {
    const x = anchor && Math.round(anchor.x);
    const y = anchor && Math.round(anchor.y);
    if (x === lastAnchor?.x && y === lastAnchor?.y) return;
    lastAnchor = anchor ? { x, y } : null;
    if (lastAnchor) {
      chat.style.setProperty('--anchor-x', `${x}px`);
      chat.style.setProperty('--anchor-y', `${y}px`);
    }
    syncChat();
  }

  function positionDialogue() {
    if (!dialog.open) return;
    const rect = frame.getBoundingClientRect();
    const screenBottom = document.documentElement.clientHeight;
    const bottom = Math.min(screenBottom - 8, Math.max(rect.bottom - 10, 116));
    dialog.style.setProperty('--dialogue-x', `${rect.left + rect.width / 2}px`);
    dialog.style.setProperty('--dialogue-bottom', `${screenBottom - bottom}px`);
    dialog.style.setProperty('--dialogue-width', `${rect.width - 16}px`);
  }

  function renderLine() {
    typewriter?.destroy();
    const line = LINES[lineIndex];
    dialogueText.innerHTML = renderDialogueTypewriterLines(
      [line], 'room-dialogue__line', DIALOGUE_CHARACTER_MS,
    ).markup;
    typewriter = syncDialogueTypewriterRuntime(dialogueText, undefined, { reducedMotion: 'typewriter' });
    void voice?.play(line, synth.roomVoice).catch(() => {
      // Dialogue remains readable when audio is unavailable.
    });
  }

  chat.addEventListener('click', () => {
    if (dialog.open) return;
    lineIndex = 0;
    dialog.showModal();
    chat.hidden = true;
    dismissChat();
    onDialogueOpen();
    positionDialogue();
    renderLine();
  });

  dialog.addEventListener('click', () => {
    voice?.stop();
    if (typewriter?.finish()) return;
    lineIndex += 1;
    if (lineIndex >= LINES.length) dialog.close();
    else renderLine();
  });
  dialog.addEventListener('cancel', () => voice?.stop());
  dialog.addEventListener('close', () => {
    voice?.stop();
    chat.hidden = false;
    typewriter?.destroy();
    typewriter = null;
    dialogueText.replaceChildren();
    frame.focus({ preventScroll: true });
  });
  window.addEventListener('resize', positionDialogue);
  window.addEventListener('scroll', positionDialogue, { passive: true });
  new ResizeObserver(positionDialogue).observe(frame);

  return { tap, setAnchor, dismissChat, isDialogueOpen: () => dialog.open };
}
