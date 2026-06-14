//the translatoer file, the words customer sees on their phone goes in here

const strings = {
  en: {
    // Language selection
    language_prompt: 'Welcome to Glam Studio!\n1. English\n2. Kiswahili',

    // Main menu
    main_menu: 'Glam Studio\n1. Check prices\n2. Book appointment\n3. Check stylist\n4. Report an issue\n5. Contact support',

    // Prices
    prices_title: 'Our Services:\n',
    prices_back: '\n0. Back',

    // Booking
    booking_service: 'Choose service:\n',
    booking_stylist: 'Choose stylist:\n',
    booking_date: 'Choose date:\n1. Today\n2. Tomorrow\n3. This weekend\n0. Back',
    booking_time: 'Choose time:\n1. 9am\n2. 11am\n3. 2pm\n4. 4pm\n0. Back',
    booking_confirm: 'Confirm booking:\n{service} with {stylist}\n{date} at {time}\n1. Yes\n2. No',
    booking_success: 'Booked! {service} with {stylist} at {time} on {date}. See you soon!',
    booking_cancelled: 'Booking cancelled. Returning to menu.',

    // Stylist
    stylist_title: 'Our Stylists:\n',
    stylist_available: ' (Available)',
    stylist_busy: ' (Busy)',
    stylist_back: '\n0. Back',

    // Complaint
    complaint_type: 'Report an issue:\n1. Bad service\n2. Wrong charge\n3. Other\n0. Back',
    complaint_describe: 'Describe your issue briefly:\n0. Back',
    complaint_confirm: 'Submit complaint?\n1. Yes\n2. No',
    complaint_success: 'Complaint received. We will contact you within 24 hours.',
    complaint_cancelled: 'Complaint cancelled.',

    // Support
    support_message: 'Contact Glam Studio:\nCall: 0700000000\nOpen: Mon-Sat 8am-6pm',

    // Errors
    invalid_input: 'Invalid choice. Please try again.',
    error: 'Sorry, something went wrong. Please try again later.',
  },

  sw: {
    // Language selection
    language_prompt: 'Karibu Glam Studio!\n1. Kiingereza\n2. Kiswahili',

    // Main menu
    main_menu: 'Glam Studio\n1. Angalia bei\n2. Weka miadi\n3. Angalia msusi\n4. Ripoti tatizo\n5. Wasiliana nasi',

    // Prices
    prices_title: 'Huduma Zetu:\n',
    prices_back: '\n0. Rudi',

    // Booking
    booking_service: 'Chagua huduma:\n',
    booking_stylist: 'Chagua msusi:\n',
    booking_date: 'Chagua tarehe:\n1. Leo\n2. Kesho\n3. Wiki hii\n0. Rudi',
    booking_time: 'Chagua wakati:\n1. Saa 3 asubuhi\n2. Saa 5 asubuhi\n3. Saa 8 mchana\n4. Saa 10 mchana\n0. Rudi',
    booking_confirm: 'Thibitisha miadi:\n{service} na {stylist}\n{date} saa {time}\n1. Ndiyo\n2. Hapana',
    booking_success: 'Imewekwa! {service} na {stylist} saa {time} tarehe {date}. Tutaonana!',
    booking_cancelled: 'Miadi imefutwa. Inarudi menyu.',

    // Stylist
    stylist_title: 'Wasusi Wetu:\n',
    stylist_available: ' (Yupo)',
    stylist_busy: ' (Ameshughulika)',
    stylist_back: '\n0. Rudi',

    // Complaint
    complaint_type: 'Ripoti tatizo:\n1. Huduma mbaya\n2. Malipo mabaya\n3. Nyingine\n0. Rudi',
    complaint_describe: 'Elezea tatizo lako kwa ufupi:\n0. Rudi',
    complaint_confirm: 'Wasilisha malalamiko?\n1. Ndiyo\n2. Hapana',
    complaint_success: 'Malalamiko yamepokelewa. Tutawasiliana nawe ndani ya masaa 24.',
    complaint_cancelled: 'Malalamiko yamefutwa.',

    // Support
    support_message: 'Wasiliana na Glam Studio:\nPiga simu: 0700000000\nWazi: Jumatatu-Jumamosi 8am-6pm',

    // Errors
    invalid_input: 'Chaguo batili. Tafadhali jaribu tena.',
    error: 'Samahani, hitilafu imetokea. Tafadhali jaribu baadaye.',
  }
};

function t(lang, key, replacements = {}) {
  const str = strings[lang]?.[key] || strings['en'][key] || key;
  return Object.entries(replacements).reduce(
    (s, [k, v]) => s.replace(`{${k}}`, v), str
  );
}

module.exports = { t };