//actual menu screen the customer interacts

const { t } = require('../i18n');

function language(session, input) {
  if (!input) {
    return { con: t('en', 'language_prompt'), session };
  }

  if (input === '1') {
    session.lang = 'en';
    session.state = 'welcome';
    return { con: t('en', 'main_menu'), session };
  }

  if (input === '2') {
    session.lang = 'sw';
    session.state = 'welcome';
    return { con: t('sw', 'main_menu'), session };
  }

  return { con: t('en', 'invalid_input') + '\n' + t('en', 'language_prompt'), session };
}

module.exports = { language };