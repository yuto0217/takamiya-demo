import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Onsen Minshuku Takamiya | Free-Flowing Hot Springs and Seafood in Kumomi, West Izu (Sample Site)',
    description:
      'A sample website for Takamiya, a small hot spring guesthouse in Kumomi Onsen, Matsuzaki, West Izu. 100% free-flowing natural hot springs and seafood cooked by the owner.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Onsen Minshuku Takamiya',
  area: '',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'Q&A',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Homemade seafood dishes, made with fish the owner catches himself.' },
    rooms: { title: 'Rooms', lead: '6-tatami Japanese rooms and 8-tatami rooms with a sunroom. Eight rooms in all.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Our dining room and baths.' },
    onsen: { title: 'Hot springs', lead: '100% free-flowing natural hot spring water, with rock baths for men and women and a private open-air bath open 24 hours.' },
    sightseeing: { title: 'Explore the area', lead: 'Kumomi in West Izu, where you can see Mt. Fuji across the sea.' },
    guide: { title: 'Before booking', lead: 'A few things we would like you to know before you book, so your stay goes smoothly.' },
    access: { title: 'Getting here', lead: 'About 2.5 hours from Numazu IC, or about 1 hour by bus from Izukyu-Shimoda Station.' },
    faq: { title: 'Q&A', lead: 'Frequently asked questions. Please call us with anything else.' },
    story: { title: 'Concept', lead: 'The story of a small hot spring guesthouse by the sea in Kumomi, West Izu.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['Seafood from Kumomi,', 'and free-flowing hot springs.'],
    message: {
      heading: 'A small hot spring guesthouse\nin Kumomi, West Izu',
      body: [
        'Takamiya is a hot spring guesthouse in Kumomi Onsen, Matsuzaki, Shizuoka. Our baths are 100% free-flowing natural hot spring water, and at night you can see a sky full of stars from the private open-air bath.',
        'The owner catches the fish we serve himself. Enjoy the sea of Kumomi with homemade seafood dishes such as sashimi boats and abalone grilled at the table.',
      ],
      signature: '',
    },
    cards: {
      cuisine: 'Sashimi boats and abalone courses, with fish the owner catches himself.',
      onsen: '100% free-flowing, with a private open-air bath, “Manten,” open 24 hours.',
      rooms: '6-tatami rooms and 8-tatami rooms with a sunroom. Eight rooms in all.',
      facilities: 'Meals are served in our dining room.',
      sightseeing: 'The sea is a short walk away. On clear days, Mt. Fuji appears across it.',
      guide: 'Shared baths and toilets, and the open-air bath may close in winter.',
      access: 'About 2.5 hours from Numazu IC. Free parking for 10 cars.',
      story: 'The story of a small hot spring guesthouse by the sea in Kumomi, West Izu.',
    },
    location: {
      heading: 'Kumomi Onsen, West Izu',
      rows: [
        { label: 'From Numazu IC (car)', value: 'About 2.5 hours' },
        { label: 'From Izukyu-Shimoda Station (bus)', value: 'About 1 hour' },
        { label: 'To the sea', value: 'A short walk' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: '100% free-flowing hot spring water',
        body: ['Our baths are 100% free-flowing natural hot spring water. Takamiya is a member of the Gensen Yuyado o Mamoru Kai, an association of inns with free-flowing hot springs.'],
      },
      {
        title: 'A private open-air bath under the stars',
        body: ['We named our stone private open-air bath “Manten,” meaning a sky full of stars. Just as the name says, at night you can bathe under the stars.'],
      },
      {
        title: 'Fish the owner catches himself',
        body: ['The owner goes out to catch the fish we serve, and turns it into homemade seafood dishes. We offer a sashimi boat course, an abalone course and a spiny lobster course.'],
      },
      {
        title: 'Mt. Fuji across the sea',
        body: [
          'Kumomi is a small fishing town on the west coast of the Izu Peninsula. On clear days you can see Mt. Fuji across Suruga Bay, and in the evening the sun sets behind Senganmon, a rock jutting into the sea.',
        ],
      },
    ],
  },

  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: '8-tatami room with sunroom',
        text: 'A Japanese-style room with a sunroom for 4–5 guests. Good for families and groups.',
        size: '8 tatami',
        beds: '',
        capacity: '4–5 guests',
        view: '',
        facilities: ['Heating and cooling', 'TV', 'Shared bath and toilet'],
      },
      {
        type: 'washitsu',
        name: '6-tatami room',
        text: 'A Japanese-style room for 2–3 guests. All eight rooms are Japanese-style.',
        size: '6 tatami',
        beds: '',
        capacity: '2–3 guests',
        view: '',
        facilities: ['Heating and cooling', 'TV', 'Shared bath and toilet'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: ['Four rooms have a washbasin', 'Baths and toilets are shared'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Private open-air bath “Manten”',
        hours: '24 hours',
        text: 'A private open-air bath made of stone. At night you can bathe under a sky full of stars. In winter it may be closed when the water temperature drops.',
      },
      {
        name: 'Rock baths (men / women)',
        hours: '',
        text: 'Indoor rock baths for men and for women, with 100% free-flowing natural hot spring water.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Kumomi Onsen (natural hot spring)' },
        { label: 'Source', value: '100% free-flowing' },
        { label: 'Kumomi Onsen water', value: 'Chloride spring that warms you well' },
        { label: 'Membership', value: 'Gensen Yuyado o Mamoru Kai (association of free-flowing hot spring inns)' },
      ],
      note: 'Kumomi Onsen is a West Izu hot spring area that opened in 1955.',
    },
    rules: {
      heading: 'Bathing',
      items: ['Use the private open-air bath when it is free, locking it from the inside', 'Please contact us about the indoor bath hours'],
    },
  },
  cuisine: {
    promises: [
      'The owner catches the fish himself',
      'We serve homemade seafood dishes',
      'Meals are served in our dining room',
      'Please tell us about food allergies before booking',
    ],
    meals: [
      {
        name: 'Sashimi boat course',
        style: 'In the dining room',
        time: '',
        text: 'A course centered on a boat of sashimi, made with local fish the owner catches.',
      },
      {
        name: 'Abalone course',
        style: 'In the dining room',
        time: '',
        text: 'Abalone grilled at the table, whole local fish sashimi, turban shell, local fish with a sweet vinegar sauce, fried dishes and more. A hot pot is added in winter.',
      },
    ],
    menu: {
      heading: 'Seafood from Kumomi port',
      note: 'The fish change depending on the day’s catch.',
      items: ['Spiny lobster, abalone, turban shell and splendid alfonsino are landed at Kumomi port', 'We also offer a spiny lobster course', 'Meals are served in our dining room'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Dining room', hours: '', text: 'Dinner and breakfast are served in the dining room.' },
      { name: 'Rock baths (men / women)', hours: '', text: 'Indoor baths with 100% free-flowing hot spring water. See “Hot springs” for details.' },
      { name: 'Private open-air bath “Manten”', hours: '24 hours', text: 'A private open-air bath made of stone.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, tax included, for 2–5 guests sharing a room.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '315 Kumomi, Matsuzaki-cho, Kamo-gun, Shizuoka 410-3615',
    map: 'Map',
    mapQuery: '静岡県賀茂郡松崎町雲見315',
    routes: [
      { label: 'By car', value: 'About 2.5 hours from Numazu IC, via Shuzenji and Toi.' },
      { label: 'By train and bus', value: 'About 1 hour by bus from Izukyu-Shimoda Station.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking (10 cars).' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 15:00 to 18:30. Please contact us about pick-up.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'The sea of Kumomi', distance: 'A short walk', text: 'Water so clear you can see the bottom. Known for swimming in summer and for diving.' },
      { name: 'Mt. Fuji across the sea', distance: '', text: 'On clear days, Mt. Fuji appears across Suruga Bay.' },
      { name: 'Senganmon', distance: '', text: 'A rock jutting into the sea. In the evening the sun sets behind it.' },
      { name: 'Nagisa no Ashiyu', distance: '', text: 'A footbath by the sea. In the warmer months, enjoy it while looking out at the water.' },
      { name: 'Izu Fishery Co-op Kumomi shop', distance: '', text: 'Sells turban shell, spiny lobster and abalone (closed Tuesdays).' },
    ],
    course: {
      heading: 'A stay at Takamiya',
      lead: 'A rough guide from check-in to check-out.',
      steps: [
        { time: '15:00–18:30', title: 'Check-in', text: 'On arrival, head first to the free-flowing hot spring.' },
        { time: 'Evening', title: 'Seafood dinner', text: 'A sashimi boat or abalone, with fish the owner caught, in the dining room.' },
        { time: 'Night', title: 'Private open-air bath “Manten”', text: 'Under a sky full of stars.' },
        { time: 'By 10:00', title: 'Check-out', text: 'Take a last look at the sea of Kumomi before you go.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: '15:00–18:30' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Pay at the inn (please ask which cards are accepted)' },
        { label: 'Parking', value: 'Free, 10 cars' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us about the cancellation policy.',
    },
    before: [
      { title: 'Baths and toilets are shared', text: 'Rooms have no bath or toilet. Four rooms have a washbasin.' },
      { title: 'The open-air bath may close in winter', text: 'When the water temperature drops, the private open-air bath may be closed in winter.' },
      { title: 'Use the private bath when it is free', text: 'No reservation is needed. If other guests are using it, please wait a little.' },
      { title: 'Check-in is until 18:30', text: 'If you will be late, please call us.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Hot springs',
        items: [
          { q: 'Is it a natural hot spring?', a: 'Yes. It is 100% free-flowing natural hot spring water.' },
          { q: 'Do I need to book the private open-air bath?', a: 'Use it when it is free, locking it from the inside. It is open 24 hours. In winter it may be closed when the water temperature drops.' },
        ],
      },
      {
        heading: 'Stays and rates',
        items: [
          { q: 'Does the price change with the number of guests?', a: 'The price is the same for 2–5 guests. For one guest, please contact us.' },
          { q: 'Do rooms have a bath or toilet?', a: 'Baths and toilets are shared. Four rooms have a washbasin.' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-558-45-0215',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Gaze at the Kumomi sea,', 'then soak in the spring.'],
      concept: 'A small hot spring minshuku in Kumomi Onsen, West Izu. Enjoy seafood caught by the owner and 100% free-flowing hot spring water.',
      points: [
        { title: '100% free-flowing', body: 'Kumomi Onsen water, with no added water or heating.' },
        { title: 'Private bath “Manten”', body: 'A stone open-air bath where you can see a sky full of stars at night.' },
        { title: 'Fish caught by the owner', body: 'Handmade seafood dishes such as a sashimi boat and grilled abalone.' },
      ],
    },
    b: {
      hero: 'At Kumomi Onsen',
      intro:
        'By the sea in Kumomi, West Izu, is a small hot spring minshuku. Relax in 100% free-flowing hot spring water and a private open-air bath under the stars. In the evening, we serve seafood caught by the owner.',
      closing: 'Spend a quiet Kumomi night with a starlit bath.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
