const { t } = require('../i18n');

function support(session) {
  const lang = session.lang || 'en';
  return { end: t(lang, 'support_message'), session };
}

module.exports = { support };