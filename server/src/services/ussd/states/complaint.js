const { t } = require('../i18n');
const { createLead } = require('../../../repositories/leads.repo');

async function complaint(session, input) {
  const lang = session.lang || 'en';

  // STEP 1: Choose issue type
  if (session.state === 'complaint_type') {
    if (input === '0') {
      session.state = 'welcome';
      return { con: t(lang, 'main_menu'), session };
    }

    const types = ['Bad service', 'Wrong charge', 'Other'];
    const chosen = types[parseInt(input) - 1];

    if (!chosen) {
      return { con: t(lang, 'invalid_input') + '\n' + t(lang, 'complaint_type'), session };
    }

    session.data.complaintType = chosen;
    session.state = 'complaint_describe';
    return { con: t(lang, 'complaint_describe'), session };
  }

  // STEP 2: Describe the issue
  if (session.state === 'complaint_describe') {
    if (input === '0') {
      session.state = 'complaint_type';
      return { con: t(lang, 'complaint_type'), session };
    }

    if (!input || input.trim() === '') {
      return { con: t(lang, 'invalid_input') + '\n' + t(lang, 'complaint_describe'), session };
    }

    session.data.complaintMessage = `${session.data.complaintType}: ${input}`;
    session.state = 'complaint_confirm';
    return { con: t(lang, 'complaint_confirm'), session };
  }

  // STEP 3: Confirm
  if (session.state === 'complaint_confirm') {
    if (input === '2') {
      session.state = 'welcome';
      session.data = {};
      return { con: t(lang, 'complaint_cancelled') + '\n' + t(lang, 'main_menu'), session };
    }

    if (input === '1') {
      await createLead({
        phone: session.phone,
        category: 'complaint',
        message: session.data.complaintMessage,
      });

      session.state = 'welcome';
      session.data = {};
      return { end: t(lang, 'complaint_success'), session };
    }

    return { con: t(lang, 'invalid_input') + '\n' + t(lang, 'complaint_confirm'), session };
  }
}

module.exports = { complaint };