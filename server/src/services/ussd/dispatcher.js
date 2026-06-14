//traffic controller that reads which state the session is in and sends the customer to the right state file


const { getSession, saveSession, clearSession } = require('./session');
const { language } = require('./states/language');
const { welcome } = require('./states/welcome');
const { prices } = require('./states/prices');
const { booking } = require('./states/booking');
const { stylist } = require('./states/stylist');
const { complaint } = require('./states/complaint');
const { support } = require('./states/support');

function clampResponse(text, max = 180) {
  return text.length > max ? text.substring(0, max - 3) + '...' : text;
}

async function dispatcher(sessionId, phoneNumber, text) {
  const inputs = text ? text.split('*') : [];
  const input = inputs[inputs.length - 1] || '';

  let session = await getSession(sessionId);
  console.log('SESSION:', JSON.stringify(session));
  session.phone = phoneNumber;

  let result;

  try {
    switch (session.state) {
      case 'language':
        result = language(session, input);
        break;

      case 'welcome':
        result = await welcome(session, input);
        break;

      case 'prices':
        result = await prices(session, input);
        break;

      case 'booking_service':
      case 'booking_stylist':
      case 'booking_date':
      case 'booking_time':
      case 'booking_confirm':
        result = await booking(session, input, sessionId);
        break;

      case 'stylist':
        result = await stylist(session, input);
        break;

      case 'complaint_type':
      case 'complaint_describe':
      case 'complaint_confirm':
        result = await complaint(session, input);
        break;

      case 'support':
        result = support(session);
        break;

      default:
        session.state = 'language';
        result = language(session, '');
    }
  } catch (err) {
    console.error('Dispatcher error:', err);
    await clearSession(sessionId);
    return { type: 'END', message: 'Sorry, something went wrong. Please try again.' };
  }

  if (result.end !== undefined) {
    await clearSession(sessionId);
    return { type: 'END', message: clampResponse(result.end) };
  }

  await saveSession(sessionId, result.session);
  return { type: 'CON', message: clampResponse(result.con) };
}

module.exports = { dispatcher };