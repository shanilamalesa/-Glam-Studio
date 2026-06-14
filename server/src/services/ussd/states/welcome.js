const { t } = require('../i18n');
const { getAllServices } = require('../../../repositories/services.repo');
const { getAllStylists } = require('../../../repositories/stylists.repo');

async function welcome(session, input) {
  const lang = session.lang || 'en';

  if (!input) {
    return { con: t(lang, 'main_menu'), session };
  }

  // Check prices
  if (input === '1') {
    const services = await getAllServices();
    const list = services
      .map((s, i) => `${i + 1}. ${s.name} - KES ${s.price}`)
      .join('\n');
    const title = lang === 'sw' ? 'Huduma Zetu:' : 'Our Services:';
    return { end: `${title}\n${list}`, session };
  }

  // Book appointment
  if (input === '2') {
    const services = await getAllServices();
    const list = services.map((s, i) => `${i + 1}. ${s.name}`).join('\n');
    session.state = 'booking_service';
    const title = lang === 'sw' ? 'Chagua huduma:' : 'Choose service:';
    const back = lang === 'sw' ? '0. Rudi' : '0. Back';
    return { con: `${title}\n${list}\n${back}`, session };
  }

  // Check stylist
  if (input === '3') {
    const stylists = await getAllStylists();
    const list = stylists
      .map((s, i) => {
        const status = s.available
          ? t(lang, 'stylist_available')
          : t(lang, 'stylist_busy');
        return `${i + 1}. ${s.name}${status}`;
      })
      .join('\n');
    const title = lang === 'sw' ? 'Wasusi Wetu:' : 'Our Stylists:';
    return { end: `${title}\n${list}`, session };
  }

  // Report issue
  if (input === '4') {
    session.state = 'complaint_type';
    return { con: t(lang, 'complaint_type'), session };
  }

  // Contact support
  if (input === '5') {
    return { end: t(lang, 'support_message'), session };
  }

  return { con: t(lang, 'invalid_input') + '\n' + t(lang, 'main_menu'), session };
}

module.exports = { welcome };