let draftPreviewActive = false;
let candidateMediaActive = false;
let setDraftModeHandler = null;
let setMediaModeHandler = null;

export function setPreviewState({ drafts = false, media = false } = {}) {
  draftPreviewActive = Boolean(drafts);
  candidateMediaActive = Boolean(drafts && media);
}

export function registerPreviewHandlers({ onDrafts, onMedia } = {}) {
  setDraftModeHandler = typeof onDrafts === 'function' ? onDrafts : null;
  setMediaModeHandler = typeof onMedia === 'function' ? onMedia : null;
}

export function isDraftPreviewActive() {
  return draftPreviewActive;
}

export function isCandidateMediaActive() {
  return candidateMediaActive;
}

export function toggleDraftPreview() {
  if (setDraftModeHandler) setDraftModeHandler(!draftPreviewActive);
}

export function toggleCandidateMedia() {
  if (setMediaModeHandler) setMediaModeHandler(!candidateMediaActive);
}
