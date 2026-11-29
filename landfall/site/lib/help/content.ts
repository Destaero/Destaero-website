/* =====================================================================
   Landfall (working name, a placeholder): Help Center content
   Round 5 (design/refine-r5.md section 10). Pure and server-safe: six
   topics and 25 articles, transcribed from 10.9 and checked against the
   build (where a sentence said more than the build does, it was changed
   to match the build; the changes are listed in the round-5 WP4 notes).
   - Paragraph text may hold [label](/path) or [label](/path#hash): only
     those become links (components/help/ArticleBody.tsx). No HTML.
   - {phone}, {email} and {currencies} are filled from lib/site.ts and
     lib/currency.ts when the text is shown.
   - Text is kept with plain quotes and apostrophes so search matches what
     people type; ArticleBody sets them as typographic quotes on screen.
   - `confirm` is what the client must approve before launch. It is never
     rendered; every such line is written as the build behaves today.
   - "Can I book stays on Landfall?" has two bodies (`when`); pages pick
     one with staysOpen() (server/env.ts) and pass it in as `open`.
   ===================================================================== */
import type { IconName } from '@/components/chrome/Sprite';
import { CURRENCIES } from '@/lib/currency';
import { SITE } from '@/lib/site';

export type TopicSlug = 'flights' | 'payments' | 'changes' | 'stays' | 'trips' | 'safety';
export type HelpTopic = { slug: TopicSlug; title: string; blurb: string; icon: IconName };
export type HelpBlock =
  | { p: string }                          // a paragraph; [label](/path) makes an internal link
  | { list: string[] }                     // bullet list
  | { steps: string[] }                    // numbered steps (an <ol>)
  | { h: string }                          // an H2 inside the article
  | { note: string; tone?: 'info' | 'warn' }; // a Notice
export type HelpArticle = {
  slug: string; topic: TopicSlug; title: string; summary: string;
  keywords: string[]; body: HelpBlock[]; related: string[];
  popular?: number;                        // order in the hub's Popular articles (1 to 8)
  when?: 'staysOpen' | 'staysClosed';      // only for the two bodies of "Can I book stays on Landfall?"
  confirm?: string;                        // what the client must confirm (never rendered)
};

/* The hub photo (design/refine-r5.md 11.4): a traveller at the departures board, 3:2, cut by WP5 */
export const HUB_PHOTO = { name: 'help/departures-board', fx: 50, fy: 45 } as const;

export const TOPICS: HelpTopic[] = [
  { slug: 'flights', title: 'Booking flights', blurb: 'Searching, fares, bags and travelers', icon: 'plane-duo' },
  { slug: 'payments', title: 'Payments and prices', blurb: "What's in the price, when you're charged, currencies", icon: 'card-duo' },
  { slug: 'changes', title: 'Changes, cancellations and refunds', blurb: 'Changing a booking, refunds and airline changes', icon: 'refund-duo' },
  { slug: 'stays', title: 'Stays', blurb: 'Booking a stay, cancellation and check-in', icon: 'bed-duo' },
  { slug: 'trips', title: 'Your trips and account', blurb: 'Booking references, e-tickets and your account', icon: 'user-duo' },
  { slug: 'safety', title: 'Privacy and security', blurb: 'Card safety and what this browser keeps', icon: 'shield-duo' }
];

export const ARTICLES: HelpArticle[] = [
  /* ---------- Booking flights ---------- */
  {
    slug: 'how-to-book-a-flight', topic: 'flights', popular: 1,
    title: 'How booking a flight works',
    summary: 'From the search to the e-ticket in your inbox, in five steps.',
    keywords: ['book', 'booking', 'how', 'search', 'steps', 'flight', 'fare', 'pay'],
    body: [
      { steps: [
        "Search. Enter where you're leaving from, where you're going, your dates and who's traveling. Leave the return date empty for a one-way trip.",
        'Compare. Every result shows the total for everyone on the booking, with taxes and fees included. Filter by stops, airlines, bags, departure time, duration and price, and sort by Best, Cheapest or Fastest.',
        'Choose your fare. Each fare lists what it includes: bags, changes, refunds and seats. The airline sets these rules and we show them as the airline sends them.',
        "Add travelers. Enter each traveler's details as they appear on the passport, and an email and phone number for the lead traveler.",
        'Pay by card. Your card goes to Stripe. Just before you pay, we check the price with the airline again.'
      ] },
      { p: "Your confirmation and booking reference arrive by email. If you're signed in, the booking is also saved in [Trips](/bookings)." }
    ],
    related: ['whats-in-my-fare', 'traveler-details', 'when-am-i-charged', 'e-tickets']
  },
  {
    slug: 'whats-in-my-fare', topic: 'flights',
    title: "What's included in my fare?",
    summary: 'Each fare lists its bags, change and refund rules and seats before you choose it.',
    keywords: ['fare', 'included', 'basic', 'economy', 'rules', 'conditions', 'refundable', 'fare rules', 'change fee'],
    body: [
      /* round 6 (FARES): the result card's line and Fare rules, the fares side by side, the full rules panel */
      { p: 'Every result shows the bags, the change fee and the refund rule of its fare under the flight. Select Fare rules to read them in full.' },
      { p: "On the flight's page, the fares sit side by side. A tick means it's included in the price. A plus means it costs extra. A minus means it isn't part of the fare. An i means the airline hasn't said, so ask us before you rely on it." },
      { p: "Under the fares, the fare rules for the fare you've picked come in four parts: Baggage, Changes, Cancellation and refunds, and Seats and cabin. The airline sets these rules, and we show them as the airline sends them." },
      /* 10.9 said a better fare shows "what it adds to your total"; the fares show their own total and the price per traveler */
      { p: 'Each fare shows its own total for everyone on the booking, and the price per traveler, so you can compare before you continue.' }
    ],
    related: ['bags', 'change-or-cancel', 'seats-and-check-in']
  },
  {
    slug: 'bags', topic: 'flights',
    title: 'How much luggage can I take?',
    summary: 'It depends on the fare. Each fare lists its cabin and checked bags.',
    keywords: ['bag', 'bags', 'luggage', 'baggage', 'cabin', 'checked', 'carry-on', 'suitcase', 'weight'],
    body: [
      /* the fare table's rows are "Personal item", "Cabin bag" and "Checked bags" */
      { p: 'Bag allowances are set by the airline and depend on the fare. Before you choose, each fare lists the personal item, cabin bag and checked bags each traveler can bring, by flight when they differ, with the weight and size when the airline gives them.' },
      { p: "When the airline doesn't give a weight or size, its own rules set the limits. The fare rules say so and link to the airline's rules when we have the link." },
      { p: 'To see only flights with bags included, use the Bags filter on the results page.' },
      { p: "When the airline sells extra bags, the fare rules show its price and limits for each. Destaero can't add bags yet. You may be able to add one with the airline after you book, using your booking reference." }
    ],
    related: ['whats-in-my-fare', 'seats-and-check-in'],
    confirm: 'Bag purchases with the airline after booking ("You may be able to add one with the airline after you book").'
  },
  {
    slug: 'children-and-infants', topic: 'flights',
    title: 'Booking for children and infants',
    summary: 'How ages work, and why each infant needs an adult.',
    keywords: ['child', 'children', 'kid', 'infant', 'baby', 'lap', 'age', 'family'],
    body: [
      { list: [
        'Adults are 12 or older on the day of the first flight.',
        'Children are 2 to 11 on the day of the first flight.',
        "Infants are under 2 on the day of the last flight, and travel on an adult's lap."
      ] },
      { p: 'You can book up to 9 travelers at once, and one infant per adult.' },
      { p: "Enter each traveler's date of birth exactly as it appears on their passport. The form tells you if an age doesn't match the type you chose." }
    ],
    related: ['traveler-details', 'how-to-book-a-flight']
  },
  {
    slug: 'traveler-details', topic: 'flights',
    title: 'Entering names and passport details',
    summary: 'Names must match the passport, and the airline may ask for passport details.',
    keywords: ['name', 'passport', 'gender', 'date of birth', 'details', 'traveler', 'spelling', 'phone', 'email'],
    body: [
      { list: [
        'Enter given names and family name exactly as they appear on the passport, in Latin letters. Spaces, hyphens and apostrophes are fine.',
        'Choose the gender shown on the passport. Airlines accept female or male.',
        'When the airline asks for passport details, enter the passport number, the country that issued it and its expiry date. The passport must still be valid after your trip.',
        'The lead traveler gives an email and a phone number with its country code. We send the confirmation and any changes to this booking there.'
      ] },
      { p: "If you're signed in, you can save travelers to fill these details in next time. Manage them in your [profile](/account)." },
      { note: "A name that doesn't match the passport can stop someone from boarding. Check every name before you pay.", tone: 'warn' }
    ],
    related: ['children-and-infants', 'manage-your-account', 'change-or-cancel']
  },
  {
    slug: 'seats-and-check-in', topic: 'flights',
    title: 'Seats and checking in',
    summary: 'Seats are chosen with the airline after you book, and you check in with the airline.',
    keywords: ['seat', 'seats', 'check in', 'check-in', 'boarding pass', 'airport'],
    body: [
      /* the fare's "Seat choice" row says "Choose before check-in" or "Assigned at check-in" (server/supply/duffel.ts) */
      { p: "Destaero doesn't sell seat selection yet. Each fare says whether you can choose a seat with the airline before check-in, or whether the airline assigns one at check-in." },
      { p: 'Check in online with the airline before you go, using your booking reference. Bring the passport or ID you entered for each traveler.' },
      { p: 'Your booking reference is in your confirmation email and in [Trips](/bookings).' }
    ],
    related: ['booking-reference', 'e-tickets', 'whats-in-my-fare']
  },

  /* ---------- Payments and prices ---------- */
  {
    slug: 'whats-in-the-price', topic: 'payments', popular: 2,
    title: 'Does the price include taxes and fees?',
    summary: 'Yes. The total you see is for everyone on the booking, with taxes and fees.',
    keywords: ['price', 'total', 'taxes', 'fees', 'included', 'per traveler', 'per night', 'hidden'],
    body: [
      { p: 'Yes. Every flight price is the total for all travelers, and every stay price is the total for the whole stay, with taxes and fees included. The price per traveler or per night sits under the total.' },
      /* the build shows a tourist tax paid at the property (Detail.tsx, Checkout.tsx); it shows no deposits */
      { p: "Some cities charge a local tourist tax, paid at the property. The property's page and the checkout say so before you pay." },
      /* the "usual" figures are the catalogue's own; the build has no 30-day price history */
      { p: 'Savings lines compare a price with the usual fare for the same route, or the usual rate for the same room.' }
    ],
    related: ['when-am-i-charged', 'other-currencies', 'price-changed']
  },
  {
    slug: 'when-am-i-charged', topic: 'payments', popular: 3,
    title: 'When is my card charged?',
    summary: 'Your bank holds the amount when you pay, and we take it once the airline or property confirms.',
    keywords: ['charge', 'charged', 'pending', 'hold', 'authorize', 'payment', 'when', 'debit'],
    body: [
      { p: 'When you select Pay, your bank approves the amount and holds it. It may show as pending in your banking app.' },
      { p: 'We take the payment only once the airline or property confirms your booking. Then your confirmation email arrives.' },
      { p: "If they can't confirm, the hold is released and you're not charged. Your bank decides how long a released hold takes to disappear from your app." },
      { p: 'Card payments go through Stripe. We never see or store your full card number.' }
    ],
    related: ['payment-didnt-go-through', 'cards-we-take', 'card-safety'],
    confirm: 'The released hold: "If they can\'t confirm, the hold is released and you\'re not charged."'
  },
  {
    slug: 'cards-we-take', topic: 'payments',
    title: 'Which cards can I pay with?',
    summary: 'Major credit and debit cards, through Stripe.',
    keywords: ['card', 'cards', 'visa', 'mastercard', 'credit', 'debit', 'pay', 'payment method'],
    body: [
      { p: 'You can pay with major credit and debit cards, including Visa and Mastercard. Payments go through Stripe.' },
      { p: "Your bank may ask you to confirm the payment, for example in its app or with a code. This security check opens in Stripe's window during checkout." }
    ],
    related: ['when-am-i-charged', 'payment-didnt-go-through', 'other-currencies'],
    confirm: 'The card brands accepted ("including Visa and Mastercard").'
  },
  {
    slug: 'other-currencies', topic: 'payments', popular: 4,
    title: 'Seeing prices in another currency',
    summary: 'You can see prices in {currencies} currencies. You always pay in US dollars.',
    keywords: ['currency', 'currencies', 'country', 'euro', 'pound', 'rupee', 'exchange rate', 'convert', 'dollars', 'usd'],
    body: [
      { p: "Choose your country or currency with the flag button at the top of the page (in the menu on a phone, and at the bottom of every page). Prices are converted at the day's exchange rate, so they're approximate, and marked with ≈ or \"about\"." },
      { p: "The rates come from the European Central Bank for the currencies it publishes, and from Currency API, a free open data source, for the others. A currency without a reliable rate is not offered, and if the rates can't be read, prices are shown in US dollars." },
      { p: 'You always pay in US dollars. Checkout shows the exact amount in US dollars before you pay. Your bank converts it and may add a fee.' },
      { p: "Amounts you've already paid, in Trips and in emails, are always shown in US dollars." }
    ],
    related: ['whats-in-the-price', 'when-am-i-charged']
  },
  {
    slug: 'price-changed', topic: 'payments',
    title: 'Why did the price change before I paid?',
    summary: 'Airlines can change fares at any time. We check just before you pay and show any change.',
    keywords: ['price changed', 'went up', 'went down', 'expired', 'valid until', 'refresh', 'fare change'],
    body: [
      { p: 'Airlines can change a fare at any time. Just before payment we check it again. If it changed, you see the new total and choose whether to continue or go back to the results.' },
      { p: 'Airline prices are only valid for a short time after a search. The booking summary shows the time a price is valid until. If it expires, refresh the price to get the current one.' }
    ],
    related: ['whats-in-the-price', 'how-to-book-a-flight']
  },
  {
    slug: 'payment-didnt-go-through', topic: 'payments',
    title: "My payment didn't go through",
    summary: 'Nothing has been charged. Check the card details, or try another card.',
    keywords: ['declined', 'failed', 'error', 'payment', 'insufficient funds', 'expired card', 'bank'],
    body: [
      { p: "When a payment doesn't go through, nothing has been charged. The message on the page says why:" },
      { list: [
        'Your card was declined: check the card details or try another card.',
        'Your bank declined it for insufficient funds: try another card.',
        'The card has expired: use a card with a later expiry date.',
        "Your bank couldn't confirm the payment: the security check didn't finish. Try again, or use another card."
      ] },
      { note: "If you saw an error after paying, check [Trips](/bookings) or your email before you try again, so you don't book twice.", tone: 'info' }
    ],
    related: ['when-am-i-charged', 'cards-we-take']
  },

  /* ---------- Changes, cancellations and refunds ---------- */
  {
    slug: 'change-or-cancel', topic: 'changes', popular: 5,
    title: 'How do I change or cancel a booking?',
    summary: 'Contact us with your booking reference. What\'s possible depends on the fare or rate rules.',
    keywords: ['change', 'cancel', 'cancellation', 'modify', 'dates', 'name', 'rebook'],
    body: [
      { p: 'To change or cancel a booking, contact us with your booking reference. In [Trips](/bookings), "Contact us to cancel" opens a message with the reference filled in.' },
      { p: "What's possible depends on the rules of your booking. For flights, the airline's fare rules decide whether a change or refund is allowed and what it costs. For stays, the rate's cancellation policy decides: free cancellation until a set date, or non-refundable." },
      { p: "You'll find the rules on your booking in Trips and in your confirmation email: for a flight, the change fee, the cancellation fee and what you'd get back; for a stay, the cancellation dates." },
      { p: 'Flight changes and refunds have to be made before the first flight leaves. If you miss a flight without canceling first, the airline may cancel the rest of the trip, including the return.' }
    ],
    related: ['refunds', 'free-cancellation', 'whats-in-my-fare'],
    confirm: 'Any Destaero fee for changes or cancellations (none is charged or mentioned today).'
  },
  {
    slug: 'refunds', topic: 'changes', popular: 6,
    title: 'When will I get my refund?',
    summary: 'Refunds go back to the card you paid with. Your bank takes a few days to show them.',
    keywords: ['refund', 'money back', 'when', 'card', 'days'],
    body: [
      /* FIX1: how to ask for one, as the build behaves today (Trips' "Contact us to cancel" opens /contact?topic=cancel) */
      { p: 'To ask for a refund, open the booking in [Trips](/bookings) and choose Contact us to cancel, or call us with your booking reference. More in [changing or canceling a booking](/help/changes/change-or-cancel).' },
      { p: "A refund goes back to the card you paid with. How much you get back depends on the fare's refund rules or the stay's cancellation policy." },
      /* Trips shows the refund amount only when it is known (a stay canceled in its free window); otherwise the card it goes to */
      { p: 'When a booking is canceled, we email you the details, and your booking in Trips shows the card the refund goes to, with the amount once it is known.' },
      { p: 'Once the airline or property approves a refund, banks usually show it within 5 to 10 business days.' }
    ],
    related: ['change-or-cancel', 'free-cancellation'],
    confirm: 'Refunds "usually within 5 to 10 business days".'
  },
  {
    slug: 'airline-changed-my-flight', topic: 'changes',
    title: 'The airline changed my flight',
    summary: "We email you and show the new times in Trips. Contact us if they don't work for you.",
    keywords: ['schedule change', 'new time', 'delayed', 'changed', 'airline changed', 'cancelled flight'],
    body: [
      /* Trips puts a notice at the top of the booking and the times below it (Bookings.tsx) */
      { p: 'Airlines sometimes change flight times after you book. When that happens, we email you, and your booking in [Trips](/bookings) shows a notice at the top with the new times below it.' },
      { p: "If the new times don't work for you, contact us with your booking reference and we'll tell you what the airline allows." }
    ],
    related: ['change-or-cancel', 'booking-reference']
  },

  /* ---------- Stays ---------- */
  {
    slug: 'booking-stays', topic: 'stays', when: 'staysClosed',
    title: 'Can I book stays on Destaero?',
    summary: 'Not yet. Stays are coming soon; flights are open now.',
    keywords: ['stays', 'hotel', 'hotels', 'book a stay', 'apartment', 'available'],
    body: [
      { p: 'Not yet. Stays are coming soon to Destaero. Until they open, stay pages show "Stays are coming soon".' },
      { p: 'Flights are open now, and the price you see is what you pay. [Search flights](/).' }
    ],
    related: ['stay-prices', 'free-cancellation', 'check-in-and-house-rules'],
    confirm: 'When stays open, switch STAYS_LIVE on.'
  },
  {
    slug: 'booking-stays', topic: 'stays', when: 'staysOpen',
    title: 'Can I book stays on Destaero?',
    summary: 'Yes. Search by city, dates, guests and rooms.',
    keywords: ['stays', 'hotel', 'hotels', 'book a stay', 'apartment', 'available'],
    body: [
      { p: 'Yes. Search stays by city, dates, guests and rooms. Results show the total for your whole stay, and each property lists its rooms and rates.' },
      { steps: [
        'Pick a city and dates.',
        'Compare stays by their total price.',
        'Choose a room and rate: breakfast, free cancellation or pay now.',
        "Add the lead guest's details and pay by card through Stripe.",
        'Your confirmation arrives by email.'
      ] }
    ],
    related: ['stay-prices', 'free-cancellation', 'check-in-and-house-rules'],
    confirm: 'When stays open, switch STAYS_LIVE on.'
  },
  {
    slug: 'stay-prices', topic: 'stays',
    title: "What does a stay's price include?",
    summary: 'The total covers every night, room and guest, with taxes and fees.',
    keywords: ['stay price', 'nightly', 'per night', 'total', 'tourist tax', 'deposit', 'city tax'],
    body: [
      { p: "A stay's total covers every night, for your rooms and guests, with taxes and fees included. The price per night sits under it." },
      /* the build shows a tourist tax paid at the property; it shows no deposits */
      { p: "Some cities charge a tourist tax. When they do, it's paid at the property, and the property's page says so before you book." }
    ],
    related: ['whats-in-the-price', 'free-cancellation']
  },
  {
    slug: 'free-cancellation', topic: 'stays', popular: 7,
    title: 'What does free cancellation mean?',
    summary: 'You can cancel without a charge until the date shown on the rate.',
    keywords: ['free cancellation', 'cancel stay', 'refundable', 'non-refundable', 'deadline'],
    body: [
      { p: 'A rate with free cancellation can be canceled without a charge until 23:59 local time on the date shown. Contact us before then with your booking reference and you get the full amount back.' },
      { p: "After that date, the property's cancellation terms apply and the booking can no longer be refunded." },
      { p: "Some rates give part of the price back until a later date. The rate's terms show each date and what you'd get back." },
      { p: "A non-refundable rate can't be refunded from the moment you book. It's usually the lower price." }
    ],
    related: ['change-or-cancel', 'refunds', 'stay-prices']
  },
  {
    slug: 'check-in-and-house-rules', topic: 'stays',
    title: 'Check-in, check-out and house rules',
    summary: 'Times and rules are on each property\'s page under House rules.',
    keywords: ['check in', 'check out', 'time', 'house rules', 'id', 'early', 'late', 'pets', 'children'],
    body: [
      { p: "Check-in and check-out times are on each property's page under House rules, with its rules for children, extra beds, pets and accessibility." },
      { p: 'Bring photo ID. The property may ask to see it, and some ask for a deposit at check-in.' },
      { p: "For early check-in or anything else about your stay, contact us with your booking reference and we'll ask the property." }
    ],
    related: ['stay-prices', 'booking-reference']
  },

  /* ---------- Your trips and account ---------- */
  {
    slug: 'booking-reference', topic: 'trips', popular: 8,
    title: 'Finding your booking and its reference',
    summary: 'Your six-character booking reference is in your confirmation email and in Trips.',
    keywords: ['booking reference', 'find booking', 'confirmation', 'reference number', 'trips', 'manage'],
    body: [
      { p: "Every booking has a reference of six letters and numbers, for example K7MQ2D. It's at the top of your confirmation email." },
      { p: 'If you booked while signed in, [Trips](/bookings) lists your upcoming, past and canceled bookings with their references, travel documents and payment details.' },
      { p: 'If you booked as a guest, keep the confirmation email. Contact us with the reference and the email you booked with for anything about the booking.' }
    ],
    related: ['e-tickets', 'do-i-need-an-account', 'change-or-cancel']
  },
  {
    slug: 'e-tickets', topic: 'trips',
    title: 'When will I get my e-tickets?',
    summary: 'Usually within a few minutes of paying, by email.',
    keywords: ['e-ticket', 'ticket', 'ticket number', 'eticket', 'confirmation email', 'not received'],
    body: [
      { p: 'Usually within a few minutes of paying. The airline issues an e-ticket number for each traveler and we email them to the lead traveler.' },
      { p: "If you're signed in, the numbers are also saved with the booking in [Trips](/bookings). The airline may ask for them at check-in." },
      { p: "Can't find the email? Check your spam folder, then contact us with your booking reference." }
    ],
    related: ['booking-reference', 'seats-and-check-in']
  },
  {
    slug: 'do-i-need-an-account', topic: 'trips',
    title: 'Do I need an account to book?',
    summary: 'No. An account keeps your bookings and travelers in one place.',
    keywords: ['account', 'guest', 'sign up', 'register', 'sign in', 'without account'],
    body: [
      { p: 'No. You can book as a guest. Your confirmation and booking reference come by email.' },
      { p: 'With an account, Trips keeps your upcoming and past bookings, their references and e-tickets, and you can save travelers so their details fill in next time. [Create an account](/register).' }
    ],
    related: ['manage-your-account', 'booking-reference']
  },
  {
    slug: 'manage-your-account', topic: 'trips',
    title: 'Password, saved travelers and deleting your account',
    summary: 'Everything about your account is in your profile.',
    keywords: ['password', 'reset', 'forgot', 'saved travelers', 'delete account', 'email preferences', 'profile'],
    body: [
      { list: [
        /* the sign-in page's link reads "Forgot your password?" (components/account/Auth.tsx) */
        'Forgot your password? Use "Forgot your password?" on the [sign in page](/login) and we\'ll email you a link.',
        'Change your password, name, email or phone in your [profile](/account).',
        'Saved travelers: add, edit or remove them in your profile.',
        'Email preferences: confirmations, receipts and changes to your bookings are always sent. You choose the rest.',
        "Delete your account in your profile. You'll need your current password."
      ] },
      { p: "Deleting your account doesn't cancel bookings you've made." }
    ],
    related: ['do-i-need-an-account', 'this-browser'],
    confirm: 'What booking data is kept after an account is deleted, and for how long.'
  },

  /* ---------- Privacy and security ---------- */
  {
    slug: 'card-safety', topic: 'safety',
    title: 'How is my card kept safe?',
    summary: 'Card details go straight from your browser to Stripe. We never see your full card number.',
    keywords: ['security', 'safe', 'card details', 'stripe', 'fraud', 'scam', 'phishing'],
    body: [
      { p: 'When you pay, your card details go straight from your browser to Stripe, our payment provider. We never see or store your full card number.' },
      { p: "We never ask for card details by phone, email or chat. If someone does, don't share them and contact us." }
    ],
    related: ['when-am-i-charged', 'this-browser'],
    confirm: '"We never ask for card details by phone, email or chat."'
  },
  {
    slug: 'this-browser', topic: 'safety',
    title: 'What Destaero keeps in your browser',
    summary: 'Your recent searches, your currency and, when you sign in, your session.',
    keywords: ['cookies', 'privacy', 'recent searches', 'data', 'browser', 'clear'],
    body: [
      { list: [
        "Recent searches and the trips you looked at are kept in this browser only, so the homepage can show them under Recommended for you. They're never sent to us. Clear them with Clear recent searches on the homepage.",
        'Your chosen currency and the country you picked it for are kept in two cookies for a year, so prices stay in that currency.',
        'When you sign in, a cookie keeps you signed in.',
        /* three more things the build keeps (proxy.ts lf_vid, lib/store.ts, Profile.tsx lf.emailprefs), added so the list is complete */
        "A cookie holds a random number for a year, so your searches aren't mixed up with other people's on the same network. It doesn't say who you are.",
        'While you book, the traveler details you type are kept in that browser tab, so a reload doesn\'t lose them. They\'re gone when you close the tab.',
        'The email preferences you set in your profile are kept in this browser.'
      ] },
      { p: 'For how we use your details, read the [privacy policy](/privacy).' }
    ],
    related: ['card-safety', 'manage-your-account'],
    confirm: 'The cookie and browser-storage list against the final cookie policy.'
  }
];

/* ---------- lookups ---------- */

/* the articles a visitor can see: one body of the stays article, by staysOpen() */
export function visibleArticles(open: boolean): HelpArticle[] {
  return ARTICLES.filter((a) => !a.when || a.when === (open ? 'staysOpen' : 'staysClosed'));
}
export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug) ?? null;
export function articleBySlug(slug: string, open: boolean): HelpArticle | null {
  return visibleArticles(open).find((a) => a.slug === slug) ?? null;
}
export const articlesIn = (topic: TopicSlug, open: boolean) => visibleArticles(open).filter((a) => a.topic === topic);
export const popularArticles = (open: boolean) =>
  visibleArticles(open).filter((a) => a.popular).sort((a, b) => (a.popular ?? 0) - (b.popular ?? 0));
export const isArticleSlug = (slug: string) => ARTICLES.some((a) => a.slug === slug);
export const articleHref = (a: Pick<HelpArticle, 'topic' | 'slug'>) => `/help/${a.topic}/${a.slug}`;

/* {phone}, {email}, {currencies} in text */
export function fill(text: string): string {
  return text.replace(/\{(phone|email|currencies)\}/g, (_, k: string) =>
    k === 'phone' ? SITE.phone : k === 'email' ? SITE.email : String(CURRENCIES.length));
}

/* every word of an article's body, for search */
function bodyText(a: HelpArticle): string {
  return a.body.map((b) => ('p' in b ? b.p : 'list' in b ? b.list.join(' ') : 'steps' in b ? b.steps.join(' ') : 'h' in b ? b.h : b.note)).join(' ');
}

/* 10.2: lower-case, split on spaces, words of 2 letters or more; 6 per word in the title, 4 in the
   keywords, 2 in the summary, 1 in the body; keep 2 or more; by score, then title; at most 20 */
export function searchHelp(q: string, open = false): HelpArticle[] {
  const words = q.toLowerCase().split(/\s+/).map((w) => w.trim()).filter((w) => w.length >= 2);
  if (!words.length) return [];
  const scored = visibleArticles(open).map((a) => {
    const title = fill(a.title).toLowerCase();
    const keys = a.keywords.join(' ').toLowerCase();
    const summary = fill(a.summary).toLowerCase();
    const body = fill(bodyText(a)).toLowerCase();
    let score = 0;
    for (const w of words) {
      if (title.includes(w)) score += 6;
      if (keys.includes(w)) score += 4;
      if (summary.includes(w)) score += 2;
      if (body.includes(w)) score += 1;
    }
    return { a, score };
  });
  return scored.filter((s) => s.score >= 2)
    .sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title))
    .slice(0, 20).map((s) => s.a);
}
