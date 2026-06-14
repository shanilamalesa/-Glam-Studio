const { t } = require('../i18n');
const { getAllStylists } = require('../../../repositories/stylists.repo');

async function stylist(session, input) {
  const lang = session.lang || 'en';
  const stylists = await getAllStylists();
  const list = stylists
    .map((s, i) => {
      const status = s.available
        ? t(lang, 'stylist_available')
        : t(lang, 'stylist_busy');
      return `${i + 1}. ${s.name}${status}`;
    })
    .join('\n');

  const message = t(lang, 'stylist_title') + list + '\n0. Back';
  return { end: message, session };
}

module.exports = { stylist };