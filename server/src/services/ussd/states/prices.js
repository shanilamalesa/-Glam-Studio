const { t } = require('../i18n');
const { getAllServices } = require('../../../repositories/services.repo');

async function prices(session, input) {
  const lang = session.lang || 'en';
  const services = await getAllServices();
  const list = services
    .map((s, i) => `${i + 1}. ${s.name} - KES ${s.price}`)
    .join('\n');

  const message = t(lang, 'prices_title') + list + '\n0. Back';
  return { end: message, session };
}

module.exports = { prices };