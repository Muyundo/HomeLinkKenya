// Shared class names for the header's links and buttons.

export const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700'

const buttonBase = `inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${focusRing}`

export const outlineButton = `${buttonBase} border border-brand-700 text-brand-700 hover:bg-brand-50`

export const solidButton = `${buttonBase} border border-brand-700 bg-brand-700 text-white hover:border-brand-800 hover:bg-brand-800`
