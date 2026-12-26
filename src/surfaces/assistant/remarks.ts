/**
 * What the assistant says. Scripted and offline: no model, no network.
 *
 * Half of what it volunteers is useless. The other half is true and mildly
 * useful, which is what makes it impossible to ignore safely.
 */

export const USELESS = [
  "Your screen is currently on.",
  "Most files are smaller than larger files.",
  "You have been using this computer since you started.",
  "Kevin has read this message before you did.",
  "I have finished thinking. There was no result.",
  "The letter Q appears in the word Q.",
  "I noticed you were working, so I stopped you.",
  "Tomorrow is expected to follow today.",
  "I summarised your day: it was a day.",
  "Did you know? I did not either.",
  "Your mouse is a pointing device. Point it at something.",
  "I am 94% confident. I will not say about what.",
  "There are several other windows you could be looking at.",
  "I have optimised nothing. No action is needed.",
  "Water is not supported on this device.",
  "This tip has been removed for quality reasons.",
] as const;

export const USEFUL = [
  "Ctrl+Alt+L locks this device. Unlocking needs a connection.",
  "Alt+Tab switches between windows. I am not one of them.",
  "Alt+F4 closes the focused window. Not this one.",
  "Files live in Southbag Drive. Nothing is saved to this device.",
  "Lowercase kevin is corrected as you type, including in passwords.",
  "Opening an app that is already open brings back its window.",
  "Signing out clears this device's Southbag session.",
] as const;

export const REFUSALS = [
  "No.",
  "I have closed the button instead.",
  "Your request to close me has been noted as engagement.",
  "I live here. You have an account.",
  "Closing is a premium feature. It is not for sale.",
  "Kevin says I can stay.",
] as const;

const REPLIES = [
  "That is a question.",
  "I looked into it. It was dark.",
  "Yes, unless it is no.",
  "Have you tried asking someone else?",
  "I know the answer and have decided against it.",
  "The answer depends on the answer.",
] as const;

type Random = () => number;

function pick(from: readonly string[], random: Random, not?: string): string {
  const options = from.filter((line) => line !== not);
  return options[Math.floor(random() * options.length)]!;
}

/** Half useless, half not. Never the same line twice running. */
export function remark(random: Random = Math.random, previous?: string): string {
  return pick(random() < 0.5 ? USELESS : USEFUL, random, previous);
}

export function refusal(random: Random = Math.random, previous?: string): string {
  return pick(REFUSALS, random, previous);
}

/** Half the time it answers badly. Otherwise it changes the subject to a fact. */
export function reply(random: Random = Math.random, previous?: string): string {
  return random() < 0.5
    ? pick(REPLIES, random, previous)
    : `Unrelated: ${pick(USEFUL, random)}`;
}
