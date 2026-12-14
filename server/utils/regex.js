const MAX_SEARCH_LENGTH = 100;

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSafeSearchRegex(rawSearch, maxLength = MAX_SEARCH_LENGTH) {
  if (rawSearch === undefined || rawSearch === null || rawSearch === '') {
    return { regex: null };
  }
  if (typeof rawSearch !== 'string') {
    return { error: 'Invalid search query.', statusCode: 400 };
  }

  const trimmed = rawSearch.trim();
  if (!trimmed) {
    return { regex: null };
  }
  if (trimmed.length > maxLength) {
    return {
      error: `Search query must not exceed ${maxLength} characters.`,
      statusCode: 400,
    };
  }

  return { regex: new RegExp(escapeRegex(trimmed), 'i') };
}

module.exports = {
  MAX_SEARCH_LENGTH,
  escapeRegex,
  buildSafeSearchRegex,
};
