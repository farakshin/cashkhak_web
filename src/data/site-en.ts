export const featuresEn = [
  {
    number: "01",
    icon: "cards" as const,
    title: "All cards at a glance",
    text: "Save each bank’s categories and find the card to use at checkout."
  },
  {
    number: "02",
    icon: "scan" as const,
    title: "Import from a screenshot",
    text: "Pick a screenshot from your bank app — Cashkhak recognizes categories and percentages for you."
  },
  {
    number: "03",
    icon: "widget" as const,
    title: "A widget on your Home Screen",
    text: "Current cashback is available without opening the app or digging through a list."
  },
  {
    number: "04",
    icon: "search" as const,
    title: "MCC reference",
    text: "Look up the merchant category for a transaction code. Your bank determines eligibility."
  }
];

export const faqEn = [
  {
    "question": "Do I need an account?",
    "answer": "No. Your saved cards, rates and preferences stay on your device. Card Offers in version 1.1.0 requires an internet connection."
  },
  {
    "question": "How do I start a new month?",
    "answer": "Open a card, select the month, copy the previous month’s categories and check your rates. In 1.1.0, you can undo a replacement and track progress in My Cards → Update Categories."
  },
  {
    "question": "How do I add a widget?",
    "answer": "Touch and hold the Home Screen, choose Add Widget, search for Кэшхак and pick a size. In 1.1.0, touch and hold the widget and choose Edit Widget to select Full, Compact or Tags."
  },
  {
    "question": "How can I check screenshot recognition?",
    "answer": "Choose a screenshot in the system picker. Review each row and correct any names or rates before saving."
  },
  {
    "question": "How does Card Offers work in 1.1.0?",
    "answer": "This separate catalog lists debit cards for Russia. The developer may receive a referral fee when you apply through a partner link and meet the offer conditions. The bank handles applications. Offers do not change your personal search results. Use the … menu to report an offer."
  },
  {
    "question": "Why did my bank pay a different amount?",
    "answer": "Cashkhak compares your entries. Check the transaction MCC, validity dates, exclusions and remaining limit with your bank."
  },
  {
    "question": "Which devices are supported?",
    "answer": "An iPhone with iOS 17 or later, or a phone with Android 8.0 or later. The app interface is in Russian."
  }
];

export const privacySectionsEn = [
  {
    "title": "Your entries and the widget",
    "paragraphs": [
      "No account is required. The app does not ask for card numbers or access to your bank account. Card labels, cashback categories, terms and settings are stored on your device. A local copy of earlier entries helps with recovery. When you edit or delete an entry, the previous version may stay in this copy until the next backup.",
      "On iOS the widget receives a snapshot for the current and next month through the shared app container. On Android the widget reads saved entries and shows categories active today. Anyone who can see your home screen may see the widget’s contents.",
      "You can edit or delete entries in the app. On iOS, deleting the app and its widgets removes their local data. Manage device backups separately in iOS settings. On Android, you can uninstall the app or clear its data in your device settings."
    ]
  },
  {
    "title": "Images and support requests",
    "paragraphs": [
      "The system picker shares the selected image with the app. Recognition runs on device without uploading the image or requesting access to the full photo library.",
      "You can review the email draft before sending it. It may include the subject, your comment and rating, and the app and operating system versions. If you send the email, the recipient will also see your email address. Hide balances, names and card details before selecting an image. Review all attachments and the recipient in the app you choose. If you use Share, your chosen service receives the files.",
      "Starting with version 1.1.0 for iOS and 0.1.1 for Android, analytics is off by default. With your consent, Cashkhak developer Ilshat Farakshin uses AppMetrica, a service provided by Yandex LLC, to evaluate features and identify difficulties during import. All features remain available if you decline.",
      "Support uses messages to respond and investigate issues. To request deletion of an email and attachments, write to support@cashhack.ru from the sending address. Removing local entries does not recall messages."
    ]
  },
  {
    "title": "Card Offers",
    "paragraphs": [
      "Starting with version 0.1.5 on Android, the app periodically checks with the server whether Card Offers is available while the app is open. Earlier Android versions have this section disabled.",
      "On iOS and Android, opening Card Offers or checking availability requests a catalog over HTTPS. The server receives technical request information including your IP address. Saved cards, personal categories and screenshots are excluded. Location permission is not required.",
      "An affiliate link opens an external website. The partner and bank may receive offer and placement identifiers, a manually selected region code and web request data. They may attribute clicks and applications for referral fees. The bank handles applications under its own policies.",
      "The reporting form receives a placement identifier and creative version. Include only information needed to review the issue."
    ]
  },
  {
    "title": "App analytics",
    "id": "app-analytics",
    "paragraphs": [
      "Version 1.0.0 for iOS and version 0.1.0 (1) for Android do not include an analytics module or send app usage statistics.",
      "Starting with version 1.1.0 for iOS and 0.1.1 for Android, analytics is off by default. The app sends the data listed below to AppMetrica, a service provided by Yandex LLC, only after you explicitly agree. Cashkhak developer Ilshat Farakshin uses these statistics to evaluate features and identify difficulties during import. All features remain available if you decline.",
      "The app reports screen views, taps, list mode changes, card and category edits, monthly updates and import steps. Search events only indicate that a search took place and whether it returned results. For the widget, only opening the app from the widget is recorded. Widget installations and impressions are not counted.",
      "For bank offers on iOS and Android, with your consent we measure views, taps, opening offer details and passing a link to the system. Events include the placement code and ad creative version. Opening a link does not tell us whether you submitted an application.",
      "The analytics module (SDK) processes device and installation identifiers, technical information about the device, operating system and app, session details and network information. Yandex can estimate your location from your IP address. These details can link actions on the same device. Yandex documentation describes servers in Russia and the European Union.",
      "Cashkhak excludes your saved cards, category names, rates, search terms, screenshots, recognized text and selected region from AppMetrica. It does not request device coordinates, use advertising identifiers (IDFA on iOS and AAID on Android) or combine activity with data from other apps for ad targeting.",
      "To give or withdraw consent, go to My Cards (Мои карты) → menu → Analytics (Аналитика). Your choice is saved on the device. Consent remains in effect until you withdraw it. Withdrawal stops new events from being sent. Turning analytics off or deleting the app does not automatically erase data already sent. To request access, correction or deletion, email support@cashhack.ru. Do not include card details."
    ]
  },
  {
    "title": "Website and App Store links",
    "paragraphs": [
      "The main site is at cashhack.ru. Older links lead to a copy on GitHub Pages. The server you visit receives request information including your IP address. App Store links include a shared campaign label for the page language for Apple analytics. The label does not identify a visitor."
    ]
  },
  {
    title: "Website analytics",
    paragraphs: [
      "Website and app consent are separate. If you allow website analytics, this site uses Google Analytics to measure page views and clicks on App Store links. Google receives information about your visit and may use analytics cookies. Card and cashback data from the app is not sent to website analytics.",
      "You can change your choice under Analytics settings at the bottom of any page."
    ]
  },
  {
    title: "Contact",
    paragraphs: ["For privacy questions, email support@cashhack.ru."]
  }
];

export const termsSectionsEn = [
  {
    title: "About the app",
    paragraphs: [
      "Cashkhak is a reference app for keeping track of cashback categories and rates on bank cards. It helps users store and compare the information they add themselves."
    ]
  },
  {
  "title": "Card Offers in version 1.1.0",
  "paragraphs": [
    "This separate catalog lists debit cards for Russia. The developer may receive a referral fee when you apply through a partner link and meet the offer conditions. The bank handles applications. Offers do not change your personal search results. Use the … menu to report an offer."
  ]
},
  {
    title: "No financial advice",
    paragraphs: [
      "Information in Cashkhak is for reference only and is not financial, investment or legal advice. The app does not represent banks and does not determine the terms of their loyalty programs.",
      "Before making a purchase, check the current categories, MCC codes, limits and other conditions in your bank's official app or documents."
    ]
  },
  {
    title: "Your data and responsibility",
    paragraphs: [
      "You are responsible for the information you add and for using the app. Do not include information in notes, card names or screenshots that you would not want included in a device backup.",
      "Cashkhak does not store banking credentials, process payments or access a user's accounts."
    ]
  },
  {
    title: "Availability and changes",
    paragraphs: [
      "We may update the app, its features and these terms. By continuing to use Cashkhak after a new version of the terms is published, you accept the updated version.",
      "The app is provided as available. We do not guarantee that information entered by a user always matches a bank's current terms."
    ]
  },
  {
    title: "Contact",
    paragraphs: ["For questions about these terms, email support@cashhack.ru."]
  }
];
