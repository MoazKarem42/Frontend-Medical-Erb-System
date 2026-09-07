import dayjs from 'dayjs';

export function formatDateTime(date) {
  if (!date) return '';
  const dateObj = new Date(date);
  return dayjs(dateObj).format('DD/MM/YYYY hh:mm A');
}
export function formatDateOnly(date) {
  if (!date) return '';
  const dateObj = new Date(date);
  return dayjs(dateObj).format('DD/MM/YYYY');
}

export function formatTimeOnly(date) {
  return dayjs(date).format('h:mm A');
}

export function formatDateTimeToText(date) {
  if (!date) return '';
  const dateObj = new Date(date);
  return dayjs(dateObj).format('MMM D, YYYY - h:mm A');
}


/** ISO-8601 after the literal "at time " in activity action strings */
const ACTION_EMBEDDED_TIME_RE =
  /at time (\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)/gi;

export function formatActionWithEmbeddedTime(action) {
  if (!action || typeof action !== 'string') return action;
  return action.replace(ACTION_EMBEDDED_TIME_RE, (full, iso) => {
    const formatted = formatDateTime(iso);
    return formatted ? `at time ${formatted}` : full;
  });
}
