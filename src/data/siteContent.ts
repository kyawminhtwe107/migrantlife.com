export const GOOGLE_PLAY_URL = "https://play.google.com/store";
export const APP_STORE_URL = "https://www.apple.com/app-store/";

export const features = [
  {
    title: "Visa reminders that stay ahead",
    body: "Track visa expiry, 90-day reporting, and the deadlines that usually get missed when life gets busy.",
    accent: "from-tide/20 via-tide/5 to-transparent"
  },
  {
    title: "Services with real follow-up",
    body: "Browse services, place orders, upload documents, and chat with admin when you need help moving forward.",
    accent: "from-ember/20 via-ember/5 to-transparent"
  },
  {
    title: "Emergency and embassy access",
    body: "Keep practical support nearby with embassy contacts, emergency information, and call-to-action shortcuts.",
    accent: "from-[#ffb37a]/35 via-transparent to-transparent"
  },
  {
    title: "Useful places around you",
    body: "Explore hospitals, police stations, playgrounds, embassies, and daily places on an interactive map.",
    accent: "from-pine/20 via-pine/5 to-transparent"
  }
] as const;

export const steps = [
  "Download Migrant Life from Google Play or the App Store.",
  "Create your account and choose your preferred language.",
  "Save your visa details, reminders, support contacts, and places in one app."
] as const;

export const screenshots = [
  {
    image: "/top-banner.png",
    eyebrow: "Home",
    title: "Daily overview for migrants in Thailand",
    body: "See reminders, services, and important updates in one place."
  },
  {
    image: "/travel-banner.png",
    eyebrow: "My Visa",
    title: "Track visa status and 90-day reporting",
    body: "Keep deadlines visible and reduce last-minute stress."
  },
  {
    image: "/emergency-banner.png",
    eyebrow: "Emergency",
    title: "Critical help should be easy to reach",
    body: "Emergency contacts and actions are designed for fast access."
  },
  {
    image: "/worker-banner.png",
    eyebrow: "Services",
    title: "Support services with admin follow-up",
    body: "Ask for help, order services, and continue the process with the team."
  }
] as const;

export const faqs = [
  {
    question: "Who is Migrant Life for?",
    answer:
      "Migrant Life is built for migrants living in Thailand who need better day-to-day tools for visas, reminders, services, useful places, and support."
  },
  {
    question: "Does the app support multiple languages?",
    answer:
      "Yes. The app is designed around multilingual use so people can access practical information more comfortably."
  },
  {
    question: "Can I use it for visa reminders and 90-day reporting?",
    answer:
      "Yes. Migrant Life helps track visa-related dates and keeps important reporting deadlines visible inside the app."
  },
  {
    question: "Can I contact support through the app?",
    answer:
      "Yes. Users can place service orders and communicate with admin through the support flow built into the app."
  }
] as const;

export const privacySections = [
  {
    title: "Information we collect",
    body:
      "Migrant Life may collect account information such as your name, email address, nationality, language preference, profile details, visa-related information, reminders you create, and documents or service details you choose to submit."
  },
  {
    title: "How we use information",
    body:
      "We use information to operate the app, personalize reminders, support service requests, improve user experience, communicate important updates, and respond to questions or support needs."
  },
  {
    title: "Location and device permissions",
    body:
      "If you allow location access, Migrant Life may use it to help detect arrival in Thailand, improve map features, and surface nearby useful places. Notification permission is used for reminders and important alerts."
  },
  {
    title: "Documents and uploaded content",
    body:
      "If you upload documents, images, or service-related files, those files may be stored securely with third-party infrastructure used to provide the service. Admin users may review submitted content when it is required for support."
  },
  {
    title: "Sharing and service providers",
    body:
      "We may rely on trusted service providers for hosting, storage, notifications, analytics, communications, and infrastructure support. We do not share personal data beyond what is reasonably necessary to operate and support the service."
  },
  {
    title: "Your choices",
    body:
      "You can update parts of your profile, manage reminders, control some permissions in your device settings, and contact us if you need help with your data or account."
  }
] as const;
