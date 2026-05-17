export type Lang = 'en' | 'ka';

export const DICT: Record<Lang, Record<string, string>> = {
  en: {
    // Navbar
    'nav.search': 'Search',
    'nav.login': 'Log In',
    'nav.language': 'Eng',

    // Categories
    'cat.events': 'Events',
    'cat.cinema': 'Cinema',
    'cat.sport': 'Sport',
    'cat.theater': 'Theater',
    'cat.bars': 'Bars',
    'cat.circus': 'Circus',

    // Sections
    'home.popular': 'Popular',
    'home.upcoming': 'Upcoming Events',
    'home.nearMe': 'Near Me',
    'home.showAll': 'Show All',
    'home.enableLocation': 'Enable Location',

    // Event details
    'event.back': 'Back to Home',
    'event.date': 'Date',
    'event.location': 'Location',
    'event.ticketPrice': 'Ticket Price',
    'event.buy': 'Buy Ticket',
    'event.save': 'Save',
    'event.saved': 'Saved',
    'event.share': 'Share',

    // Checkout
    'checkout.title': 'Checkout',
    'checkout.back': 'Back to Event',
    'checkout.email': 'Email (ticket & receipt)',
    'checkout.payment': 'Payment Method',
    'checkout.ticket': 'Ticket Type',
    'checkout.purchase': 'Purchase',
    'checkout.success': 'Payment Successful',
    'checkout.quanity': 'Ticket Quantity',
    'checkout.total': 'სულ გადასახდელი',
    'checkout.summary': 'შეკვეთის შეჯამება',
  },

  ka: {
    // Navbar
    'nav.search': 'ძებნა',
    'nav.login': 'ავტორიზაცია',
    'nav.language': 'ქარ',

    // Categories
    'cat.events': 'ივენთები',
    'cat.cinema': 'კინო',
    'cat.sport': 'სპორტი',
    'cat.theater': 'თეატრი',
    'cat.bars': 'ბარები',
    'cat.circus': 'ცირკი',

    // Sections
    'home.popular': 'პოპულარული',
    'home.upcoming': 'მომავალი ივენთები',
    'home.nearMe': 'ჩემთან ახლოს',
    'home.showAll': 'ყველას ნახვა',
    'home.enableLocation': 'ლოკაციის ჩართვა',

    // Event details
    'event.back': 'მთავარ გვერდზე',
    'event.date': 'თარიღი',
    'event.location': 'ლოკაცია',
    'event.ticketPrice': 'ბილეთის ფასი',
    'event.buy': 'ბილეთის ყიდვა',
    'event.save': 'დამახსოვრება',
    'event.saved': 'დამახსოვრებულია',
    'event.share': 'გაზიარება',

    // Checkout
    'checkout.title': 'გადახდა',
    'checkout.back': 'ივენთზე დაბრუნება',
    'checkout.email': 'ელფოსტა (ბილეთი & ჩეკი)',
    'checkout.payment': 'გადახდის მეთოდი',
    'checkout.purchase': 'გადახდა',
    'checkout.success': 'გადახდა წარმატებულია',
    'checkout.ticket': 'ბილეთის ტიპი',
    'checkout.quanity': 'ბილეთის რაოდენობა',
    'checkout.total': 'სულ გადასახდელი',
    'checkout.summary': 'შეკვეთის შეჯამება',
  },
};

