const { t } = require('../i18n');
const { getAllServices } = require('../../../repositories/services.repo');
const { getAllStylists } = require('../../../repositories/stylists.repo');
const { createAppointment } = require('../../../repositories/appointments.repo');
const { saveDraft, clearDraft } = require('../session');
const AfricasTalking = require('africastalking');

const at = AfricasTalking({
  apiKey: process.env.AT_API_KEY,
  username: process.env.AT_USERNAME,
});
const sms = at.SMS;

async function booking(session, input, sessionId) {
  const lang = session.lang || 'en';
  if (!session.data) session.data = {};

  const serviceTitle = lang === 'sw' ? 'Chagua huduma:' : 'Choose service:';
  const stylistTitle = lang === 'sw' ? 'Chagua msusi:' : 'Choose stylist:';
  const backBtn = lang === 'sw' ? '0. Rudi' : '0. Back';

  if (session.state === 'booking_service') {
    const services = await getAllServices();
    const list = services.map((s, i) => `${i + 1}. ${s.name}`).join('\n');
    if (!input || input === '') {
      return { con: `${serviceTitle}\n${list}\n${backBtn}`, session };
    }
    if (input === '0') {
      session.state = 'welcome';
      return { con: t(lang, 'main_menu'), session };
    }
    const chosen = services[parseInt(input) - 1];
    if (!chosen) {
      return { con: `${t(lang, 'invalid_input')}\n${serviceTitle}\n${list}\n${backBtn}`, session };
    }
    session.data.serviceId = chosen.id;
    session.data.serviceName = chosen.name;
    session.state = 'booking_stylist';
    const stylists = await getAllStylists();
    const stylistList = stylists.map((s, i) => {
      const busy = lang === 'sw' ? ' (Ameshughulika)' : ' (Busy)';
      return `${i + 1}. ${s.name}${s.available ? '' : busy}`;
    }).join('\n');
    return { con: `${stylistTitle}\n${stylistList}\n${backBtn}`, session };
  }

  if (session.state === 'booking_stylist') {
    const stylists = await getAllStylists();
    const stylistList = stylists.map((s, i) => {
      const busy = lang === 'sw' ? ' (Ameshughulika)' : ' (Busy)';
      return `${i + 1}. ${s.name}${s.available ? '' : busy}`;
    }).join('\n');
    if (input === '0') {
      session.state = 'booking_service';
      const services = await getAllServices();
      const list = services.map((s, i) => `${i + 1}. ${s.name}`).join('\n');
      return { con: `${serviceTitle}\n${list}\n${backBtn}`, session };
    }
    const chosen = stylists[parseInt(input) - 1];
    if (!chosen) {
      return { con: `${t(lang, 'invalid_input')}\n${stylistTitle}\n${stylistList}\n${backBtn}`, session };
    }
    session.data.stylistId = chosen.id;
    session.data.stylistName = chosen.name;
    session.state = 'booking_date';
    return { con: t(lang, 'booking_date'), session };
  }

  if (session.state === 'booking_date') {
    if (input === '0') {
      session.state = 'booking_stylist';
      const stylists = await getAllStylists();
      const stylistList = stylists.map((s, i) => {
        const busy = lang === 'sw' ? ' (Ameshughulika)' : ' (Busy)';
        return `${i + 1}. ${s.name}${s.available ? '' : busy}`;
      }).join('\n');
      return { con: `${stylistTitle}\n${stylistList}\n${backBtn}`, session };
    }
    const dates = ['Today', 'Tomorrow', 'This weekend'];
    const chosen = dates[parseInt(input) - 1];
    if (!chosen) {
      return { con: `${t(lang, 'invalid_input')}\n${t(lang, 'booking_date')}`, session };
    }
    session.data.date = chosen;
    session.state = 'booking_time';
    await saveDraft(sessionId, session.data);
    return { con: t(lang, 'booking_time'), session };
  }

  if (session.state === 'booking_time') {
    if (input === '0') {
      session.state = 'booking_date';
      return { con: t(lang, 'booking_date'), session };
    }
    const times = ['9am', '11am', '2pm', '4pm'];
    const chosen = times[parseInt(input) - 1];
    if (!chosen) {
      return { con: `${t(lang, 'invalid_input')}\n${t(lang, 'booking_time')}`, session };
    }
    session.data.time = chosen;
    session.state = 'booking_confirm';
    return { con: t(lang, 'booking_confirm', {
      service: session.data.serviceName,
      stylist: session.data.stylistName,
      date: session.data.date,
      time: chosen,
    }), session };
  }

  if (session.state === 'booking_confirm') {
    if (input === '2') {
      session.state = 'welcome';
      session.data = {};
      return { con: t(lang, 'booking_cancelled') + '\n' + t(lang, 'main_menu'), session };
    }
    if (input === '1') {
      const { serviceId, stylistId, date, time, serviceName, stylistName } = session.data;
      await createAppointment({ phone: session.phone, serviceId, stylistId, date, time });
      try {
        await sms.send({
          to: [session.phone],
          message: t(lang, 'booking_success', { service: serviceName, stylist: stylistName, date, time }),
          from: 'GlamStudio',
        });
      } catch (err) {
        console.error('SMS error:', err.message);
      }
      await clearDraft(sessionId);
      const successMsg = t(lang, 'booking_success', { service: serviceName, stylist: stylistName, date, time });
      session.data = {};
      session.state = 'welcome';
      return { end: successMsg, session };
    }
    return { con: `${t(lang, 'invalid_input')}\n${t(lang, 'booking_confirm', {
      service: session.data.serviceName,
      stylist: session.data.stylistName,
      date: session.data.date,
      time: session.data.time,
    })}`, session };
  }
}

module.exports = { booking };
