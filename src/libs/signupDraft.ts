// In-memory store for sign-up data. It resets when the app reloads.
export const signupDraft: { phone?: string; pin?: string; selfieUri?: string } = {};