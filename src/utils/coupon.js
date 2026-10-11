/**
 * Utility functions for Coupon management
 */

/**
 * Computes the status of a coupon based on its expiry date.
 * - 'expired': expire is before now
 * - 'expires_soon': within 7 days from now
 * - 'active': otherwise
 *
 * @param {string|Date} expireDate
 * @returns {'active' | 'expires_soon' | 'expired'}
 */
export function getCouponStatus(expireDate) {
  if (!expireDate) return 'expired';

  const expire = new Date(expireDate);
  if (Number.isNaN(expire.getTime())) return 'expired';

  const now = new Date();
  if (expire < now) {
    return 'expired';
  }

  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  if (expire <= sevenDaysFromNow) {
    return 'expires_soon';
  }

  return 'active';
}

/**
 * Converts a selected calendar date to an ISO string representing
 * the END of that day in the local timezone (23:59:59.999).
 *
 * @param {Date|string|number} dateInput
 * @returns {string|null} ISO 8601 string
 */
export function toEndOfDayIsoString(dateInput) {
  if (!dateInput) return null;

  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return null;

  date.setHours(23, 59, 59, 999);
  return date.toISOString();
}

/**
 * Converts a stored ISO date string back to a local Date object for the date picker.
 *
 * @param {string} isoString
 * @returns {Date|null}
 */
export function fromIsoToLocalDate(isoString) {
  if (!isoString) return null;

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;

  return date;
}

/**
 * Checks whether an error is a MongoDB duplicate key error (E11000).
 *
 * @param {any} error
 * @returns {boolean}
 */
export function isDuplicateKeyError(error) {
  const errorData = error?.response?.data;
  const message = errorData?.message ?? error?.message;

  if (typeof message === 'string') {
    const lower = message.toLowerCase();
    return message.includes('E11000') || lower.includes('duplicate key');
  }

  return false;
}
