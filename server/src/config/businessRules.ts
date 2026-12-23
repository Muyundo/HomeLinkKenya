/**
 * HomeLink Kenya business rules.
 *
 * Product policy that is the same in every environment: booking deadlines,
 * travel buffer, commission, data retention and availability limits.
 * Environment-specific settings and secrets belong in env.ts instead.
 *
 * Values live in code so every change is reviewed and recorded in Git.
 * The rules are validated when this module loads; invalid values stop the
 * server from starting rather than producing wrong bookings or payouts.
 */

export interface BusinessRules {
  readonly booking: {
    /** Deadline for the cleaner to accept, propose a new price, or decline. */
    readonly responseDeadline: DeadlinePolicy
    /** Deadline for the customer to approve or reject a proposed price. */
    readonly priceDecisionDeadline: DeadlinePolicy
    /** Furthest ahead a scheduled booking may start, in days. */
    readonly maxAdvanceDays: number
    /**
     * Minimum gap between two bookings of the same cleaner, in minutes.
     * Applied on both sides in every conflict check; never stored in
     * booking end times.
     */
    readonly travelBufferMinutes: number
    readonly immediate: {
      /**
       * How long after acceptance the cleaner is expected to arrive, in
       * minutes. Acceptance is not arrival: the booking workflow uses this
       * to set the expected start of an immediate booking.
       */
      readonly expectedArrivalMinutes: number
    }
  }
  readonly availability: {
    /** "Available now" lasts this long when a cleaner switches it on. */
    readonly availableNowDefaultMinutes: number
    /** Longest "available now" period a cleaner may choose. */
    readonly availableNowMaxMinutes: number
  }
  readonly commission: {
    /**
     * Platform commission in basis points (0–10,000; 1,000 = 10%).
     * Copied onto each booking at confirmation. The fee is rounded down to
     * whole shillings and the cleaner's earnings are total minus fee, so the
     * two always add up exactly to the agreed total.
     */
    readonly rateBps: number
  }
  readonly privacy: {
    /**
     * Months after a booking ends before its exact location is erased.
     * Erasure removes BookingLocation only; the booking record remains.
     * Confirm the period against legal advice and the privacy policy.
     */
    readonly locationRetentionMonths: number
  }
}

/**
 * A deadline is `immediateMinutes` after the triggering event for immediate
 * bookings. For scheduled bookings it is the earlier of
 * `scheduledMaxMinutes` after the event or `scheduledCutoffBeforeStartMinutes`
 * before the start. Scheduled requests or proposals that would leave less
 * than `scheduledMinimumWindowMinutes` to respond are rejected.
 */
export interface DeadlinePolicy {
  readonly immediateMinutes: number
  readonly scheduledMaxMinutes: number
  readonly scheduledCutoffBeforeStartMinutes: number
  readonly scheduledMinimumWindowMinutes: number
}

const DEFAULT_BUSINESS_RULES: BusinessRules = {
  booking: {
    responseDeadline: {
      immediateMinutes: 10,
      scheduledMaxMinutes: 120,
      scheduledCutoffBeforeStartMinutes: 60,
      scheduledMinimumWindowMinutes: 15,
    },
    priceDecisionDeadline: {
      immediateMinutes: 15,
      scheduledMaxMinutes: 120,
      scheduledCutoffBeforeStartMinutes: 60,
      scheduledMinimumWindowMinutes: 15,
    },
    maxAdvanceDays: 30,
    travelBufferMinutes: 30,
    immediate: {
      expectedArrivalMinutes: 60,
    },
  },
  availability: {
    availableNowDefaultMinutes: 240,
    availableNowMaxMinutes: 720,
  },
  commission: {
    // No commission until HomeLink sets a rate.
    rateBps: 0,
  },
  privacy: {
    locationRetentionMonths: 12,
  },
}

const MINUTES_PER_DAY = 24 * 60

/** Returns a list of problems; an empty list means the rules are valid. */
export function validateBusinessRules(rules: BusinessRules): string[] {
  const problems: string[] = []

  function checkInteger(name: string, value: number, min: number, max: number) {
    if (!Number.isInteger(value) || value < min || value > max) {
      problems.push(
        `${name} must be an integer from ${min} to ${max}, got ${value}`,
      )
    }
  }

  function checkDeadline(name: string, policy: DeadlinePolicy) {
    checkInteger(`${name}.immediateMinutes`, policy.immediateMinutes, 1, 240)
    checkInteger(
      `${name}.scheduledMaxMinutes`,
      policy.scheduledMaxMinutes,
      1,
      MINUTES_PER_DAY,
    )
    checkInteger(
      `${name}.scheduledCutoffBeforeStartMinutes`,
      policy.scheduledCutoffBeforeStartMinutes,
      0,
      MINUTES_PER_DAY,
    )
    checkInteger(
      `${name}.scheduledMinimumWindowMinutes`,
      policy.scheduledMinimumWindowMinutes,
      1,
      240,
    )

    if (policy.scheduledMinimumWindowMinutes > policy.scheduledMaxMinutes) {
      problems.push(
        `${name}.scheduledMinimumWindowMinutes cannot exceed scheduledMaxMinutes`,
      )
    }
  }

  const { booking, availability, commission, privacy } = rules

  checkDeadline('booking.responseDeadline', booking.responseDeadline)
  checkDeadline('booking.priceDecisionDeadline', booking.priceDecisionDeadline)
  checkInteger('booking.maxAdvanceDays', booking.maxAdvanceDays, 1, 365)
  checkInteger(
    'booking.travelBufferMinutes',
    booking.travelBufferMinutes,
    0,
    240,
  )
  checkInteger(
    'booking.immediate.expectedArrivalMinutes',
    booking.immediate.expectedArrivalMinutes,
    1,
    240,
  )

  checkInteger(
    'availability.availableNowDefaultMinutes',
    availability.availableNowDefaultMinutes,
    1,
    MINUTES_PER_DAY,
  )
  checkInteger(
    'availability.availableNowMaxMinutes',
    availability.availableNowMaxMinutes,
    1,
    MINUTES_PER_DAY,
  )
  if (
    availability.availableNowDefaultMinutes >
    availability.availableNowMaxMinutes
  ) {
    problems.push(
      'availability.availableNowDefaultMinutes cannot exceed availableNowMaxMinutes',
    )
  }

  checkInteger('commission.rateBps', commission.rateBps, 0, 10_000)
  checkInteger(
    'privacy.locationRetentionMonths',
    privacy.locationRetentionMonths,
    1,
    120,
  )

  return problems
}

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) deepFreeze(child)
    Object.freeze(value)
  }
  return value
}

const problems = validateBusinessRules(DEFAULT_BUSINESS_RULES)
if (problems.length > 0) {
  throw new Error(`Invalid business rules:\n  - ${problems.join('\n  - ')}`)
}

/** The validated, read-only business rules for the application. */
export const businessRules: BusinessRules = deepFreeze(DEFAULT_BUSINESS_RULES)
