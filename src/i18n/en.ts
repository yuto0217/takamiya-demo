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
    rooms: 'Rooms',
    onsen: 'Hot Springs',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    rooms: { title: 'Rooms', lead: 'Japanese-style rooms of 6 and 8 tatami mats. Eight rooms in total.' },
    onsen: { title: 'Hot Springs', lead: 'Natural hot spring water, 100% free-flowing from the source.' },
    cuisine: { title: 'Dining', lead: 'Homemade seafood dishes, made with fish the owner catches himself.' },
    facilities: { title: 'Facilities', lead: 'Our dining room, baths and more.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'About 2.5 hours by car from Numazu IC, or about 1 hour by bus from Izukyu-Shimoda Station.' },
    sightseeing: { title: 'Sightseeing', lead: 'Kumomi in West Izu, where you can see Mt. Fuji across the sea.' },
    guide: { title: 'Information & FAQ', lead: 'Check-in and check-out, payment and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['Seafood from the Kumomi coast,', 'and free-flowing hot springs.'],
    lead: 'A hot spring guesthouse in Kumomi Onsen, Matsuzaki, Shizuoka. Enjoy homemade seafood dishes such as a sashimi platter and grilled live abalone, made with fish the owner catches himself, and hot spring water 100% free-flowing from the source.',
    introHeading: 'Free-flowing hot springs, homemade seafood, and Mt. Fuji across the sea',
    cardsHeading: 'Discover Takamiya',
  },
  about: {
    sections: [
      {
        title: 'Soak in 100% free-flowing hot spring water',
        body: [
          'Our baths use natural hot spring water, 100% free-flowing from the source. There are separate rock baths for men and women, and “Manten”, a private stone open-air bath open 24 hours. At night, true to its name, you can look up at a sky full of stars. Takamiya is a member of the Association for Protecting Gensen Hot Spring Inns, a group of inns with free-flowing source water.',
          'Kumomi Onsen opened in 1955, relatively early for West Izu. Its chloride spring water contains calcium and other minerals, tastes slightly salty, and is said to warm you well. It is known for easing nerve pain, stiff shoulders and poor circulation, and for being good for the skin.',
        ],
      },
      {
        title: 'Taste seafood the owner caught himself',
        body: [
          'The owner goes out to catch the fish he serves to guests, and cooks it into homemade seafood dishes.',
          'Spiny lobster, abalone, turban shell and splendid alfonsino (kinmedai) are caught at Kumomi port. We offer a course with a boat-shaped platter of local fish, a course with grilled live abalone, turban shell and whole local fish sashimi, and a spiny lobster course.',
        ],
      },
      {
        title: 'See the sea of Kumomi, and Mt. Fuji across it',
        body: [
          'From Kumomi you can see Mt. Fuji across Suruga Bay. The sea is just a short walk from the inn, and the view of the blue sea and Mt. Fuji together is something special to Kumomi.',
          'Mt. Fuji is said to be easiest to see from around November to February, when the air is clear, especially in the morning. In the evening, you can also watch the sun set into the western sea.',
        ],
      },
    ],
    local: {
      heading: 'Kumomi, West Izu',
      lead: 'Kumomi is a small fishing town on the western coast of the Izu Peninsula. Enjoy warming hot springs, a sea with views of Mt. Fuji and the sunset, and seafood from the port.',
      items: [
        {
          title: 'Kumomi Onsen',
          text: 'A West Izu hot spring area that opened in 1955. Its chloride spring water warms you well, and the “Nagisa Footbath” by the sea lets you soak your feet while looking out over the water in the warmer months.',
        },
        {
          title: 'The sea of Kumomi',
          text: 'The water is so clear you can see the seabed, and the area is popular for swimming in summer and known for diving. On clear days you can see Mt. Fuji across the sea, and in the evening the sun sets beyond Senganmon, a rock arch jutting out of the sea.',
        },
        {
          title: 'Seafood',
          text: 'Spiny lobster, abalone, turban shell and kinmedai are caught at Kumomi port. At the Izu Fisheries Cooperative’s Kumomi shop (closed Tuesdays), you can buy turban shell, spiny lobster and abalone.',
        },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room (6 tatami)',
        text: 'A Japanese-style room for 2–3 guests. All eight rooms are Japanese-style.',
        size: '6 tatami mats',
        beds: '',
        capacity: '2–3 guests',
        view: '',
        facilities: ['Air conditioning and heating', 'TV', 'Shared bath and toilet'],
      },
      {
        type: 'washitsu',
        name: 'Japanese-style room with sunroom (8 tatami)',
        text: 'A Japanese-style room with a sunroom (hiroen) for 4–5 guests. Good for families and groups.',
        size: '8 tatami mats',
        beds: '',
        capacity: '4–5 guests',
        view: '',
        facilities: ['Air conditioning and heating', 'TV', 'Shared bath and toilet'],
      },
    ],
    amenities: {
      heading: 'Amenities',
      items: ['Four rooms have a washbasin', 'Please contact us about other amenities'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Private open-air bath “Manten”',
        hours: '24 hours',
        text: 'A private open-air bath made of stone. At night you can bathe under a sky full of stars. Note: in winter it may be closed when the water temperature drops.',
      },
      {
        name: 'Rock baths (men / women)',
        hours: '',
        text: 'Indoor rock baths for men and for women.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Kumomi Onsen (natural hot spring)' },
        { label: 'Source', value: '100% free-flowing' },
        { label: 'Membership', value: 'Gensen Yuyado o Mamoru Kai (association of free-flowing hot spring inns)' },
      ],
      note: 'Please contact us about the spring type and its benefits.',
    },
    rules: {
      heading: 'Bathing',
      items: ['Use the private open-air bath when it is free, locking it from the inside', 'Please contact us about the indoor bath hours'],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Sashimi boat course',
        style: 'In the dining room',
        time: '',
        text: 'A course centered on a boat-shaped sashimi platter, made from local fish caught by the owner.',
      },
      {
        name: 'Abalone course',
        style: 'In the dining room',
        time: '',
        text: 'A course with grilled live abalone, an assortment of whole-fish sashimi, turban shell, local fish with sweet-and-sour sauce, fried dishes and more. A hot pot is added in winter.',
      },
    ],
    menu: {
      heading: 'The owner’s homemade seafood',
      note: 'The kinds of fish change with each day’s catch.',
      items: ['The owner goes out to catch the fish he serves', 'A spiny lobster course is also available', 'Meals are served in the dining room'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us before booking about food allergies.',
    },
  },
  facilities: {
    items: [
      { name: 'Dining room', hours: '', text: 'Dinner and breakfast are served in the dining room.' },
      { name: 'Private open-air bath “Manten”', hours: '24 hours', text: 'A private stone open-air bath. See “Hot Springs” for details.' },
      { name: 'Rock baths (men / women)', hours: '', text: 'Indoor baths with 100% free-flowing hot spring water.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax, for 2–5 guests.',
    perPerson: 'Per adult',
    empty: 'No plans are available at the moment.',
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
    parking: { heading: 'Parking', text: 'Free parking for 10 cars.' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 15:00 to 18:30. Please contact us about pick-up.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'The sea of Kumomi', distance: 'A short walk', text: 'The sea is just a short walk from the inn.' },
      { name: 'Mt. Fuji across the sea', distance: '', text: 'On clear days, Mt. Fuji can be seen beyond the sea from Kumomi.' },
    ],
    course: {
      heading: 'A stay at Takamiya',
      lead: 'A rough guide from check-in to check-out.',
      steps: [
        { time: '15:00–18:30', title: 'Check-in', text: 'Start with a soak in the free-flowing hot spring.' },
        { time: 'Evening', title: 'Seafood dinner', text: 'A sashimi platter or abalone, made from the owner’s catch.' },
        { time: 'Night', title: 'Private bath “Manten”', text: 'Open 24 hours, under a sky full of stars.' },
        { time: 'By 10:00', title: 'Check-out', text: 'Take a look at the sea of Kumomi before you leave.' },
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
    faq: {
      heading: 'FAQ',
      items: [
        { q: 'Is it a natural hot spring?', a: 'Yes. It is natural hot spring water, 100% free-flowing from the source.' },
        { q: 'Do I need to book the private open-air bath?', a: 'You can use it whenever it is free, locking it from the inside. It is open 24 hours. Note: in winter it may be closed when the water temperature drops.' },
        { q: 'Does the price change with the number of guests?', a: 'The price is the same for 2–5 guests. Please contact us for one guest.' },
        { q: 'Do rooms have a bath and toilet?', a: 'Baths and toilets are shared. Four rooms have a washbasin.' },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & Inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-558-45-0215',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  news: {
    heading: 'News',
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
