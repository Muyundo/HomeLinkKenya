/**
 * Kenyan mobile number validation and normalisation.
 *
 * Numbers are stored in E.164 format: +254 followed by the 9-digit national
 * number, e.g. +254712345678 or +254112345678.
 *
 * Supported mobile ranges (Communications Authority of Kenya numbering plan):
 *   7XX XXX XXX  – the original 07 mobile range
 *   10X XXX XXX  – 010x mobile range (e.g. Airtel 0100–0102)
 *   11X XXX XXX  – 011x mobile range (e.g. Safaricom 0110–0115)
 * Review KENYAN_MOBILE_NATIONAL_NUMBER when the regulator opens new ranges.
 */

const KENYA_COUNTRY_CODE = '254'

/** 9-digit national significant number of a Kenyan mobile line. */
const KENYAN_MOBILE_NATIONAL_NUMBER = /^(?:7\d{8}|1[01]\d{7})$/

/** A stored, normalised Kenyan mobile number. */
const KENYAN_MOBILE_E164 = /^\+254(?:7\d{8}|1[01]\d{7})$/

/** Characters people commonly type between digits. */
const SEPARATORS = /[\s\-.()]/g

/**
 * Accepts the common ways Kenyans write a mobile number and returns it in
 * E.164 form, or null if it is not a supported Kenyan mobile number.
 *
 * Accepted: 0712345678, 712345678, 254712345678, +254712345678,
 * 00254712345678, +2540712345678, with optional spaces, dashes, dots or
 * brackets.
 */
export function normalizeKenyanMobile(input: string): string | null {
  const compact = input.trim().replace(SEPARATORS, '')
  if (compact.length > 16) return null

  let nationalNumber: string
  if (compact.startsWith(`+${KENYA_COUNTRY_CODE}`)) {
    nationalNumber = compact.slice(4)
  } else if (compact.startsWith(`00${KENYA_COUNTRY_CODE}`)) {
    nationalNumber = compact.slice(5)
  } else if (compact.startsWith(KENYA_COUNTRY_CODE) && compact.length === 12) {
    nationalNumber = compact.slice(3)
  } else if (compact.startsWith('0') && compact.length === 10) {
    nationalNumber = compact.slice(1)
  } else {
    nationalNumber = compact
  }

  // Tolerate a trunk 0 kept after the country code, e.g. +254 0712 345 678.
  if (nationalNumber.length === 10 && nationalNumber.startsWith('0')) {
    nationalNumber = nationalNumber.slice(1)
  }

  return KENYAN_MOBILE_NATIONAL_NUMBER.test(nationalNumber)
    ? `+${KENYA_COUNTRY_CODE}${nationalNumber}`
    : null
}

/** True if the value is already a normalised Kenyan mobile number. */
export function isKenyanMobileE164(value: string): boolean {
  return KENYAN_MOBILE_E164.test(value)
}
