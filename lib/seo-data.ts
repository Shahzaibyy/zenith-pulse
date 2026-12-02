// Single source of truth for SEO content: site facts, services and cities.
// Service pages live at /services/[slug], city pages at /software-house/[city].

export const SITE = {
  url: 'https://zenithpulse.uk',
  name: 'Zenith Pulse',
  legalName: 'Zenith Pulse',
  tagline: 'Software House in Pakistan',
  phone: '+923099718473',
  phoneDisplay: '+92 309 9718473',
  phoneKsa: '+966549433876',
  email: 'shahzaibshah0028@gmail.com',
  whatsapp: 'https://wa.me/923099718473',
  locality: 'Islamabad',
  region: 'Islamabad Capital Territory',
  country: 'PK',
  linkedin: 'https://www.linkedin.com/in/shahzaib-dev/',
}

export type FaqItem = { q: string; a: string }

export type Service = {
  slug: string
  name: string // short name for cards and links
  title: string // <title> (keep under ~60 chars, brand appended by template)
  h1: string
  description: string // meta description, ~150-160 chars
  intro: string
  who: string[] // businesses it fits
  features: { title: string; text: string }[]
  keywords: string[]
  faq: FaqItem[]
  related: string[] // other service slugs
}

export const SERVICES: Service[] = [
  {
    slug: 'pos-software',
    name: 'POS Software',
    title: 'POS Software in Pakistan — Retail & Restaurant POS System',
    h1: 'POS software built for Pakistani businesses',
    description:
      'Cloud POS system for shops, marts, restaurants and pharmacies in Pakistan. Sales, inventory, barcode, receipts, multi-branch reports and FBR-ready invoicing.',
    intro:
      'A point of sale system should be fast at the counter and honest in the back office. We build and set up POS software that works on a laptop, a touch screen or an Android tablet, keeps selling when the internet drops, and gives owners live sales and stock figures on their phone.',
    who: ['Retail shops and boutiques', 'Supermarkets and marts', 'Restaurants, cafés and bakeries', 'Pharmacies and medical stores', 'Mobile, electronics and hardware stores', 'Multi-branch chains'],
    features: [
      { title: 'Fast billing', text: 'Barcode scanning, quick keys, discounts, split payments (cash, card, JazzCash, Easypaisa) and thermal receipt printing.' },
      { title: 'Inventory and stock', text: 'Live stock levels, low-stock alerts, purchase orders, supplier ledgers and stock transfer between branches.' },
      { title: 'Works offline', text: 'Sales continue during internet or power cuts and sync automatically when the connection returns.' },
      { title: 'FBR-ready invoicing', text: 'Invoice format and integration path for FBR POS requirements for Tier-1 retailers.' },
      { title: 'Owner dashboard', text: 'Daily sales, profit, best sellers and cashier performance on web and mobile, for every branch.' },
      { title: 'Roles and audit', text: 'Separate cashier, manager and owner access, with a log of voids, refunds and price changes.' },
    ],
    keywords: ['POS software Pakistan', 'POS system Pakistan', 'point of sale software', 'retail POS', 'cloud POS', 'FBR POS integration', 'billing software Pakistan', 'inventory software'],
    faq: [
      { q: 'Does the POS work without internet?', a: 'Yes. Billing runs locally and syncs to the cloud when the connection returns, so load-shedding or a slow connection does not stop sales.' },
      { q: 'Can you integrate the POS with FBR?', a: 'We build invoicing to the FBR POS format and handle the integration for retailers who are required to report sales to FBR.' },
      { q: 'What hardware do I need?', a: 'Any Windows PC, laptop or Android tablet works. We can recommend and set up barcode scanners, thermal printers and cash drawers.' },
      { q: 'Can I manage several branches?', a: 'Yes. Each branch has its own stock and cashiers, and the owner sees combined and per-branch reports from one account.' },
    ],
    related: ['restaurant-management-software', 'mart-grocery-software', 'pharmacy-management-software', 'erp-inventory-software'],
  },
  {
    slug: 'restaurant-management-software',
    name: 'Restaurant Software',
    title: 'Restaurant POS & Management Software in Pakistan',
    h1: 'Restaurant POS and management software',
    description:
      'Restaurant POS for dine-in, takeaway and delivery in Pakistan: table orders, kitchen display, recipes and stock, waiter app, online ordering and daily sales reports.',
    intro:
      'Restaurants lose money in small leaks: missed kitchen tickets, untracked wastage, and delivery orders typed in twice. Our restaurant software ties the counter, kitchen, waiters and online orders into one system so every order is tracked from the table to the bill.',
    who: ['Fast food and pizza outlets', 'Dine-in restaurants and BBQ', 'Cafés, tea shops and bakeries', 'Cloud kitchens', 'Food courts and franchises'],
    features: [
      { title: 'Dine-in, takeaway, delivery', text: 'Table map, order types, running bills, service charges and split bills.' },
      { title: 'Kitchen display (KDS)', text: 'Orders go straight to kitchen screens or printers by station, with timers.' },
      { title: 'Waiter app', text: 'Waiters take orders on an Android phone and send them to the kitchen instantly.' },
      { title: 'Recipe costing and stock', text: 'Ingredients deduct per dish sold, so you see food cost and wastage.' },
      { title: 'Online ordering', text: 'Your own ordering website or app, with orders landing in the same POS.' },
      { title: 'Deals and loyalty', text: 'Combo deals, happy hours, discounts and customer history.' },
    ],
    keywords: ['restaurant POS Pakistan', 'restaurant management software', 'restaurant billing software', 'kitchen display system', 'cafe POS', 'online food ordering system'],
    faq: [
      { q: 'Can delivery orders come into the same system?', a: 'Yes. Orders from your website, app or phone calls land in the same POS and kitchen queue, so nothing is entered twice.' },
      { q: 'Do I need special hardware for the kitchen?', a: 'No. A kitchen printer or any Android tablet or TV with a browser can act as the kitchen display.' },
      { q: 'Can you build my own food ordering app?', a: 'Yes. We built and run Bhook Laagi, a food delivery platform with customer, rider and restaurant apps, so we can build a branded ordering app for your restaurant or chain.' },
    ],
    related: ['food-delivery-merchant-apps', 'pos-software', 'mobile-app-development', 'website-development'],
  },
  {
    slug: 'food-delivery-merchant-apps',
    name: 'Delivery & Merchant Apps',
    title: 'Food Delivery App & Merchant App Development in Pakistan',
    h1: 'Food delivery, rider and merchant app development',
    description:
      'We build delivery platforms in Pakistan: customer app, rider app, merchant/partner app and admin panel with live tracking, payouts and commissions. Proven in production.',
    intro:
      'We are not describing this from a brochure. Our team built and operates Bhook Laagi, a live delivery platform in Attock and Fateh Jang with a customer app, a rider app, a merchant (partner) app and an admin panel. We can build the same kind of platform for your city, chain or marketplace.',
    who: ['Food and grocery delivery startups', 'Restaurant chains wanting their own app', 'Courier and pick-and-drop services', 'Pharmacy and mart delivery', 'Local marketplaces'],
    features: [
      { title: 'Customer app', text: 'Store listings, menus, cart, deals, live order tracking, chat and push notifications.' },
      { title: 'Rider app', text: 'Order offers with loud alerts, navigation, proof of delivery, earnings and cash collection.' },
      { title: 'Merchant / partner app', text: 'Incoming order alerts, menu and stock control, opening hours, payouts and sales reports.' },
      { title: 'Admin panel', text: 'Zones, commissions, fees, approvals, refunds, support and live operations map.' },
      { title: 'Errands and pick & drop', text: 'Parcel delivery and "buy for me" errands with OTP handover.' },
      { title: 'Payments', text: 'Cash on delivery, wallets and online payments with settlement reports.' },
    ],
    keywords: ['food delivery app development Pakistan', 'merchant app', 'rider app development', 'delivery app like foodpanda', 'on-demand delivery app', 'multi-vendor marketplace app'],
    faq: [
      { q: 'Have you built a delivery app before?', a: 'Yes. Bhook Laagi, our own delivery platform, runs in production in Attock and Fateh Jang with customer, rider and merchant apps on Google Play.' },
      { q: 'How long does a delivery platform take?', a: 'A first version with customer, rider, merchant and admin apps usually takes 8 to 14 weeks, depending on features.' },
      { q: 'Will I own the code?', a: 'Yes. You get the source code, your own app store listings and your own servers.' },
    ],
    related: ['mobile-app-development', 'restaurant-management-software', 'mart-grocery-software', 'ecommerce-development'],
  },
  {
    slug: 'pharmacy-management-software',
    name: 'Pharmacy Software',
    title: 'Pharmacy Management Software & Medical Store POS in Pakistan',
    h1: 'Pharmacy management software for medical stores',
    description:
      'Pharmacy software for medical stores in Pakistan: batch and expiry tracking, barcode POS, supplier and distributor ledgers, short-item lists and branch reports.',
    intro:
      'A medical store carries thousands of items, each with batches and expiry dates. Our pharmacy software tracks every batch from the distributor to the counter, warns you before stock expires and makes billing quick for the person at the counter.',
    who: ['Independent medical stores', 'Pharmacy chains', 'Hospital pharmacies', 'Medicine distributors and wholesalers'],
    features: [
      { title: 'Batch and expiry tracking', text: 'Sell first-to-expire, with alerts for near-expiry and expired stock.' },
      { title: 'Fast medicine search', text: 'Search by brand, generic name or formula, with substitutes.' },
      { title: 'Loose and strip sales', text: 'Sell by box, strip or tablet with correct pricing.' },
      { title: 'Distributor ledgers', text: 'Purchases, returns, claims and payables per distributor.' },
      { title: 'Short list and reorder', text: 'Automatic short-item list from sales and minimum levels.' },
      { title: 'Delivery and online orders', text: 'Optional ordering app with prescription upload and home delivery.' },
    ],
    keywords: ['pharmacy software Pakistan', 'medical store software', 'pharmacy POS', 'pharmacy management system', 'medicine inventory software', 'expiry tracking software'],
    faq: [
      { q: 'Can it handle expiry dates for every batch?', a: 'Yes. Every purchase is recorded by batch and expiry, and the counter sells the earliest-expiring stock first.' },
      { q: 'Can I import my existing medicine list?', a: 'Yes. We import your item list from Excel or your old software during setup.' },
    ],
    related: ['pos-software', 'hospital-management-system', 'erp-inventory-software', 'food-delivery-merchant-apps'],
  },
  {
    slug: 'hospital-management-system',
    name: 'Hospital & Clinic Software',
    title: 'Hospital Management System & Clinic Software in Pakistan',
    h1: 'Hospital management system and clinic software',
    description:
      'Hospital and clinic management software in Pakistan: patient registration, OPD tokens, appointments, EMR, lab, pharmacy, IPD wards and billing in one system.',
    intro:
      'From a single-doctor clinic to a multi-department hospital, the same problems repeat: long queues, paper files and billing that does not match what was done. Our hospital management system connects reception, doctors, lab, pharmacy and accounts around one patient record.',
    who: ['Clinics and polyclinics', 'Private hospitals', 'Diagnostic labs', 'Dental and eye clinics', 'Physiotherapy centres'],
    features: [
      { title: 'Registration and OPD', text: 'Patient MR numbers, OPD tokens, queues and doctor schedules.' },
      { title: 'Appointments', text: 'Online booking, SMS or WhatsApp reminders and follow-ups.' },
      { title: 'Electronic medical records', text: 'History, vitals, diagnoses, prescriptions and attachments per patient.' },
      { title: 'Lab and radiology', text: 'Test orders, sample tracking and printable or online reports.' },
      { title: 'IPD and wards', text: 'Admissions, bed management, procedures and discharge summaries.' },
      { title: 'Billing and panels', text: 'Cash and panel or insurance billing, receipts and daily cash reports.' },
    ],
    keywords: ['hospital management system Pakistan', 'clinic management software', 'HMS software', 'EMR software', 'lab management system', 'patient management system'],
    faq: [
      { q: 'Is patient data kept private?', a: 'Yes. Access is role-based, every record view is logged and data is encrypted in transit and at rest.' },
      { q: 'Can patients book appointments online?', a: 'Yes. We add online booking on your website or a patient app, with reminders by SMS or WhatsApp.' },
    ],
    related: ['pharmacy-management-software', 'ai-chatbot-development', 'custom-software-development', 'mobile-app-development'],
  },
  {
    slug: 'real-estate-software',
    name: 'Real Estate Software',
    title: 'Real Estate Software, Property CRM & Portal Development Pakistan',
    h1: 'Real estate software, CRM and property portals',
    description:
      'Real estate software in Pakistan: property CRM for agents, listing portals, housing society management, plot booking, installment plans and dealer commissions.',
    intro:
      'Real estate in Pakistan runs on leads, files and installments. We build CRMs for agencies, listing websites for developers and society management systems that track every plot, file transfer and installment.',
    who: ['Real estate agencies', 'Builders and developers', 'Housing societies', 'Property investors and dealers'],
    features: [
      { title: 'Lead CRM', text: 'Capture leads from Facebook, website and calls, assign to agents and track follow-ups.' },
      { title: 'Property listings portal', text: 'Search by city, area, price and type, with maps and photo galleries.' },
      { title: 'Society management', text: 'Plot inventory, booking, file transfers, allotment and NOCs.' },
      { title: 'Installment plans', text: 'Schedules, reminders, receipts, late fees and statements per file.' },
      { title: 'Dealer commissions', text: 'Dealer network, inventory holds and commission settlement.' },
      { title: 'Owner and buyer portal', text: 'Buyers check balances, download statements and pay online.' },
    ],
    keywords: ['real estate software Pakistan', 'property CRM', 'housing society management software', 'real estate website development', 'property portal development', 'plot booking software'],
    faq: [
      { q: 'Can you build a property portal for my agency?', a: 'Yes. We build listing websites with search filters, maps, agent profiles and lead capture that feed straight into your CRM.' },
      { q: 'Can the system track plot installments?', a: 'Yes. Each file has its own installment schedule, reminders, receipts and statement.' },
    ],
    related: ['website-development', 'custom-software-development', 'ai-chatbot-development', 'mobile-app-development'],
  },
  {
    slug: 'mart-grocery-software',
    name: 'Mart & Grocery Software',
    title: 'Supermarket & Mart POS, Grocery App Development in Pakistan',
    h1: 'Software for supermarkets, marts and grocery stores',
    description:
      'Mart and supermarket software in Pakistan: barcode POS, thousands of SKUs, weighing scales, supplier management, multi-branch stock and online grocery delivery apps.',
    intro:
      'A mart sells thousands of items a day at thin margins, so speed at the till and accuracy in stock decide profit. We set up POS and inventory that handle large catalogues, and online grocery apps so your regular customers can order from home.',
    who: ['Supermarkets and hypermarkets', 'Marts and general stores', 'Cash and carry', 'Grocery delivery businesses'],
    features: [
      { title: 'High-volume billing', text: 'Barcode and weighing-scale support with several counters running at once.' },
      { title: 'Large catalogues', text: 'Thousands of SKUs with categories, variants and bulk price updates.' },
      { title: 'Purchasing', text: 'Supplier orders, goods received, returns and payables.' },
      { title: 'Multi-branch', text: 'Central catalogue and pricing with per-branch stock and transfers.' },
      { title: 'Grocery app', text: 'Your own ordering app and website with delivery slots.' },
      { title: 'Loyalty', text: 'Customer cards, points and targeted offers.' },
    ],
    keywords: ['supermarket POS Pakistan', 'mart software', 'grocery store software', 'online grocery app development', 'retail inventory software', 'cash and carry software'],
    faq: [
      { q: 'Can it work with weighing scales?', a: 'Yes. We support barcode-printing scales for fruit, vegetables and loose items.' },
      { q: 'Can my customers order online?', a: 'Yes. We build a grocery app and website connected to the same stock, so online orders never oversell.' },
    ],
    related: ['pos-software', 'food-delivery-merchant-apps', 'erp-inventory-software', 'ecommerce-development'],
  },
  {
    slug: 'school-management-system',
    name: 'School Management System',
    title: 'School Management System Software in Pakistan',
    h1: 'School and college management system',
    description:
      'School management software in Pakistan: admissions, fee vouchers, attendance, exams and result cards, timetables, parent app and SMS or WhatsApp alerts.',
    intro:
      'Schools spend too much time on fee vouchers, attendance registers and result cards. Our school management system automates the paperwork and keeps parents informed through an app and messages.',
    who: ['Private schools and school chains', 'Colleges and academies', 'Madrasas', 'Tuition and coaching centres'],
    features: [
      { title: 'Admissions and records', text: 'Student profiles, documents, classes and sections.' },
      { title: 'Fee management', text: 'Fee vouchers, concessions, fines, bank and online payments and defaulter lists.' },
      { title: 'Attendance', text: 'Student and staff attendance, with automatic absence alerts to parents.' },
      { title: 'Exams and results', text: 'Marks entry, grading and printable result cards.' },
      { title: 'Parent app', text: 'Homework, fee status, attendance and announcements on the phone.' },
      { title: 'Payroll', text: 'Staff salaries, leaves and payslips.' },
    ],
    keywords: ['school management system Pakistan', 'school software', 'fee management software', 'student management system', 'college management software'],
    faq: [
      { q: 'Can parents pay fees online?', a: 'Yes. Vouchers can be paid at a bank or online, and payments reconcile automatically.' },
    ],
    related: ['custom-software-development', 'mobile-app-development', 'erp-inventory-software', 'website-development'],
  },
  {
    slug: 'erp-inventory-software',
    name: 'ERP & Inventory Software',
    title: 'ERP & Inventory Management Software in Pakistan',
    h1: 'ERP, inventory and accounting software',
    description:
      'Custom ERP and inventory software for distributors, manufacturers and wholesalers in Pakistan: stock, purchasing, sales, accounts, payroll and reports.',
    intro:
      'Off-the-shelf ERPs are either too heavy or do not fit how Pakistani distributors and manufacturers actually work. We build ERP modules around your process: stock, orders, order bookers, accounts and production.',
    who: ['Distributors and wholesalers', 'Manufacturers and factories', 'Exporters', 'Trading companies'],
    features: [
      { title: 'Inventory', text: 'Multi-warehouse stock, batches, serial numbers and valuation.' },
      { title: 'Sales and order booking', text: 'Order booker app, routes, invoices and credit limits.' },
      { title: 'Purchasing', text: 'Requisitions, purchase orders, goods received and vendor payables.' },
      { title: 'Accounts', text: 'Chart of accounts, vouchers, ledgers, trial balance and tax reports.' },
      { title: 'Production', text: 'Bills of materials, work orders and costing.' },
      { title: 'HR and payroll', text: 'Attendance, salaries, advances and payslips.' },
    ],
    keywords: ['ERP software Pakistan', 'inventory management software', 'accounting software Pakistan', 'distribution management software', 'order booking app'],
    faq: [
      { q: 'Can you connect the ERP to my existing POS?', a: 'Yes. We integrate with your POS, website or e-commerce store so sales and stock stay in one place.' },
    ],
    related: ['pos-software', 'custom-software-development', 'mart-grocery-software', 'school-management-system'],
  },
  {
    slug: 'ecommerce-development',
    name: 'E-commerce Development',
    title: 'E-commerce Website & Online Store Development in Pakistan',
    h1: 'E-commerce website and online store development',
    description:
      'E-commerce websites in Pakistan with cash on delivery, JazzCash, Easypaisa and card payments, courier integration, inventory sync and SEO-ready product pages.',
    intro:
      'We build online stores that load fast on mobile data, take payments the way Pakistani customers pay, and book couriers without copy-pasting addresses.',
    who: ['Clothing and fashion brands', 'Electronics and mobile shops', 'Home-based businesses', 'Wholesalers going online', 'Exporters selling abroad'],
    features: [
      { title: 'Local payments', text: 'Cash on delivery, JazzCash, Easypaisa, bank transfer and cards.' },
      { title: 'Courier integration', text: 'Book TCS, Leopards, PostEx, Trax or M&P shipments and track them.' },
      { title: 'Inventory sync', text: 'Stock shared with your shop POS so online and offline never oversell.' },
      { title: 'SEO product pages', text: 'Fast pages, structured data and clean URLs that rank on Google.' },
      { title: 'Marketing', text: 'Discount codes, abandoned cart reminders and WhatsApp updates.' },
      { title: 'Mobile app', text: 'Optional Android and iOS app on the same catalogue.' },
    ],
    keywords: ['ecommerce website development Pakistan', 'online store development', 'Shopify developer Pakistan', 'ecommerce website Lahore', 'ecommerce website Karachi'],
    faq: [
      { q: 'Can I take cash on delivery?', a: 'Yes. COD is supported, along with JazzCash, Easypaisa, bank transfer and card payments.' },
    ],
    related: ['website-development', 'mobile-app-development', 'pos-software', 'mart-grocery-software'],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development',
    title: 'Mobile App Development Company in Pakistan — Android & iOS',
    h1: 'Android and iOS app development',
    description:
      'Mobile app development company in Pakistan building Android and iOS apps with Flutter and React Native, from design to Google Play and App Store launch.',
    intro:
      'We design, build and publish mobile apps for startups and businesses, and we keep them running after launch. Our own apps are live on Google Play, so we know the whole path from first screen to store approval.',
    who: ['Startups', 'Retail, restaurant and delivery businesses', 'Healthcare and education', 'Companies digitising field work'],
    features: [
      { title: 'Flutter and React Native', text: 'One codebase for Android and iOS without losing native feel.' },
      { title: 'UI/UX design', text: 'Figma designs and clickable prototypes before development starts.' },
      { title: 'Backend and admin', text: 'APIs, databases and admin panels to run the app.' },
      { title: 'Maps and tracking', text: 'Live location, routes and geofenced zones.' },
      { title: 'Payments and notifications', text: 'Wallets, online payments, push and in-app alerts.' },
      { title: 'Store launch', text: 'Google Play and App Store listing, review and releases.' },
    ],
    keywords: ['mobile app development Pakistan', 'app development company Pakistan', 'Android app development', 'iOS app development', 'Flutter developers Pakistan'],
    faq: [
      { q: 'Do you publish the app on Google Play and the App Store?', a: 'Yes. We handle store listings, policy forms and releases under your own developer account.' },
    ],
    related: ['food-delivery-merchant-apps', 'website-development', 'custom-software-development', 'ai-chatbot-development'],
  },
  {
    slug: 'website-development',
    name: 'Website Development',
    title: 'Website Development Company in Pakistan — Business Websites',
    h1: 'Website design and development',
    description:
      'Website development in Pakistan: fast, mobile-first and SEO-optimised business websites, landing pages and web portals built with Next.js and React.',
    intro:
      'Your website is often the first thing a customer checks. We build fast, mobile-first websites that load on slow connections, show up on Google and turn visitors into calls and WhatsApp messages.',
    who: ['Small and medium businesses', 'Clinics, schools and agencies', 'Manufacturers and exporters', 'Startups'],
    features: [
      { title: 'Mobile-first design', text: 'Designed for phones first, where most of your visitors are.' },
      { title: 'Technical SEO', text: 'Clean URLs, sitemaps, structured data and Core Web Vitals.' },
      { title: 'Lead capture', text: 'WhatsApp, call and form buttons wired to your team.' },
      { title: 'Easy updates', text: 'A simple CMS so you can change text and photos yourself.' },
      { title: 'Google Business setup', text: 'Search Console, Analytics and Google Business Profile set up.' },
      { title: 'Hosting and care', text: 'Fast hosting, SSL, backups and updates.' },
    ],
    keywords: ['website development Pakistan', 'web development company Pakistan', 'website design Islamabad', 'website design Lahore', 'SEO friendly website'],
    faq: [
      { q: 'Will my website be SEO-friendly?', a: 'Yes. Every site ships with sitemaps, structured data, fast loading and Search Console set up.' },
    ],
    related: ['ecommerce-development', 'mobile-app-development', 'real-estate-software', 'ai-chatbot-development'],
  },
  {
    slug: 'ai-chatbot-development',
    name: 'AI & WhatsApp Chatbots',
    title: 'AI Chatbot & WhatsApp Bot Development in Pakistan',
    h1: 'AI chatbots and WhatsApp automation',
    description:
      'AI chatbot development in Pakistan: WhatsApp Business bots, website chat and voice assistants that answer customers in English and Urdu, take orders and book appointments.',
    intro:
      'Most Pakistani customers message on WhatsApp first. We build AI assistants that answer common questions, take orders and book appointments around the clock, and hand over to a person when needed.',
    who: ['Restaurants and retail', 'Clinics and hospitals', 'Real estate agencies', 'Schools and academies', 'Customer support teams'],
    features: [
      { title: 'WhatsApp Business API', text: 'Official WhatsApp bots with menus, catalogues and order flows.' },
      { title: 'English and Urdu', text: 'Understands English, Urdu and Roman Urdu messages.' },
      { title: 'Trained on your business', text: 'Answers from your prices, policies and FAQs.' },
      { title: 'Connected to your systems', text: 'Creates orders, bookings and leads in your POS or CRM.' },
      { title: 'Human handover', text: 'Passes the chat to your team when the bot is unsure.' },
      { title: 'Voice assistants', text: 'Phone and IVR voice agents for call centres.' },
    ],
    keywords: ['AI chatbot Pakistan', 'WhatsApp chatbot Pakistan', 'WhatsApp automation', 'AI development company Pakistan', 'voice AI assistant'],
    faq: [
      { q: 'Can the chatbot reply in Urdu?', a: 'Yes. It understands and replies in English, Urdu and Roman Urdu.' },
    ],
    related: ['custom-software-development', 'website-development', 'restaurant-management-software', 'hospital-management-system'],
  },
  {
    slug: 'custom-software-development',
    name: 'Custom Software',
    title: 'Custom Software Development Company in Pakistan',
    h1: 'Custom software development',
    description:
      'Custom software development in Pakistan: web apps, SaaS products, APIs, cloud and DevOps, and modernising old systems, for local businesses and clients abroad.',
    intro:
      'When nothing off the shelf fits, we build it. Our engineers design and ship web applications, SaaS products, integrations and cloud infrastructure for businesses in Pakistan, the Gulf and beyond.',
    who: ['Businesses with unique processes', 'SaaS founders', 'Companies replacing old desktop software', 'Overseas clients outsourcing to Pakistan'],
    features: [
      { title: 'Web applications', text: 'Dashboards, portals and internal tools.' },
      { title: 'SaaS products', text: 'Multi-tenant products with billing and onboarding.' },
      { title: 'APIs and integrations', text: 'Connecting payments, couriers, SMS, FBR and third-party systems.' },
      { title: 'Cloud and DevOps', text: 'AWS, Azure and GCP setup, CI/CD, monitoring and backups.' },
      { title: 'Legacy modernisation', text: 'Moving desktop or old PHP systems to modern web apps.' },
      { title: 'Dedicated team', text: 'Hire our developers monthly for ongoing work.' },
    ],
    keywords: ['software house Pakistan', 'custom software development Pakistan', 'software company Islamabad', 'software development outsourcing Pakistan', 'SaaS development'],
    faq: [
      { q: 'Do you work with clients outside Pakistan?', a: 'Yes. We work with clients in the Gulf, UK and elsewhere, with a team in Saudi Arabia for regional projects.' },
    ],
    related: ['erp-inventory-software', 'ai-chatbot-development', 'mobile-app-development', 'website-development'],
  },
]

export type City = {
  slug: string
  name: string
  province: string
  note: string // one or two lines of genuinely local context
  focus: string[] // service slugs most relevant locally
  nearby: string[] // city slugs
  onsite?: boolean // we can visit in person
}

// Order matters: first entries are shown first on the home page.
export const CITIES: City[] = [
  { slug: 'islamabad', name: 'Islamabad', province: 'Islamabad Capital Territory', onsite: true, note: 'Our base. We meet clients in person across Islamabad, from Blue Area and F-sectors to DHA, Bahria and Gulberg Greens, and support many IT, healthcare and real estate businesses in the capital.', focus: ['custom-software-development', 'real-estate-software', 'hospital-management-system', 'website-development'], nearby: ['rawalpindi', 'attock', 'taxila', 'murree'] },
  { slug: 'rawalpindi', name: 'Rawalpindi', province: 'Punjab', onsite: true, note: 'Rawalpindi’s busy retail markets such as Saddar, Raja Bazar and Commercial Market, along with its restaurants and private hospitals, need fast billing and reliable stock control. We visit Rawalpindi clients in person.', focus: ['pos-software', 'restaurant-management-software', 'hospital-management-system', 'mart-grocery-software'], nearby: ['islamabad', 'taxila', 'wah-cantt', 'chakwal'] },
  { slug: 'lahore', name: 'Lahore', province: 'Punjab', note: 'Lahore has one of the country’s busiest food scenes and a large retail and fashion market. We build restaurant POS, e-commerce stores and delivery apps for Lahore businesses and support them remotely with on-site visits for larger rollouts.', focus: ['restaurant-management-software', 'ecommerce-development', 'food-delivery-merchant-apps', 'real-estate-software'], nearby: ['gujranwala', 'sheikhupura', 'kasur', 'faisalabad'] },
  { slug: 'karachi', name: 'Karachi', province: 'Sindh', note: 'Karachi is Pakistan’s commercial hub, with large distributors, marts and pharmacies. We build ERP, POS and delivery software for Karachi businesses, delivered remotely with clear weekly milestones.', focus: ['erp-inventory-software', 'mart-grocery-software', 'pharmacy-management-software', 'ecommerce-development'], nearby: ['hyderabad'] },
  { slug: 'faisalabad', name: 'Faisalabad', province: 'Punjab', note: 'Faisalabad’s textile mills, wholesalers and traders need inventory, production and accounts that match how they actually work. We build ERP and POS software for Faisalabad businesses.', focus: ['erp-inventory-software', 'pos-software', 'ecommerce-development', 'custom-software-development'], nearby: ['lahore', 'sargodha', 'jhang', 'sheikhupura'] },
  { slug: 'sialkot', name: 'Sialkot', province: 'Punjab', note: 'Sialkot exports sports goods, surgical instruments and leather worldwide. We build export-ready websites, order tracking and ERP systems for Sialkot manufacturers and exporters.', focus: ['erp-inventory-software', 'website-development', 'ecommerce-development', 'custom-software-development'], nearby: ['gujranwala', 'gujrat', 'lahore'] },
  { slug: 'attock', name: 'Attock', province: 'Punjab', onsite: true, note: 'We run Bhook Laagi, our own food delivery platform, in Attock, so we know local restaurants, marts and shops first-hand and can visit you in person.', focus: ['food-delivery-merchant-apps', 'pos-software', 'restaurant-management-software', 'mart-grocery-software'], nearby: ['fateh-jang', 'hassan-abdal', 'taxila', 'pindi-gheb'] },
  { slug: 'fateh-jang', name: 'Fateh Jang', province: 'Punjab', onsite: true, note: 'Fateh Jang is home turf: Bhook Laagi delivers food here every day. We set up POS, delivery and online ordering for Fateh Jang restaurants, marts and pharmacies and support them in person.', focus: ['food-delivery-merchant-apps', 'pos-software', 'pharmacy-management-software', 'mart-grocery-software'], nearby: ['attock', 'pindi-gheb', 'rawalpindi', 'islamabad'] },
  { slug: 'chakwal', name: 'Chakwal', province: 'Punjab', onsite: true, note: 'Chakwal’s growing retail, schools and clinics are moving from registers to software. We set up POS, school and clinic systems for Chakwal businesses and can visit for installation and training.', focus: ['pos-software', 'school-management-system', 'hospital-management-system', 'mart-grocery-software'], nearby: ['talagang', 'jhelum', 'rawalpindi'] },
  { slug: 'multan', name: 'Multan', province: 'Punjab', note: 'Multan’s agriculture trade, wholesale markets and hospitals need dependable inventory, billing and patient systems. We build and support software for Multan businesses remotely.', focus: ['erp-inventory-software', 'pos-software', 'hospital-management-system', 'school-management-system'], nearby: ['bahawalpur', 'dera-ghazi-khan'] },
  { slug: 'peshawar', name: 'Peshawar', province: 'Khyber Pakhtunkhwa', note: 'Peshawar’s wholesale bazaars, restaurants and medical stores move high volume. We build POS, pharmacy and ERP systems for Peshawar businesses.', focus: ['pos-software', 'pharmacy-management-software', 'restaurant-management-software', 'erp-inventory-software'], nearby: ['mardan', 'kohat', 'attock'] },
  { slug: 'gujranwala', name: 'Gujranwala', province: 'Punjab', note: 'Gujranwala’s manufacturers and its famous food streets both need software that keeps up. We build ERP for industry and POS for restaurants and shops.', focus: ['erp-inventory-software', 'restaurant-management-software', 'pos-software'], nearby: ['lahore', 'sialkot', 'gujrat'] },
  { slug: 'hyderabad', name: 'Hyderabad', province: 'Sindh', note: 'We build POS, pharmacy and school software for Hyderabad businesses, delivered and supported remotely.', focus: ['pos-software', 'pharmacy-management-software', 'school-management-system'], nearby: ['karachi'] },
  { slug: 'quetta', name: 'Quetta', province: 'Balochistan', note: 'We build POS, inventory and websites for Quetta traders and businesses, delivered and supported remotely.', focus: ['pos-software', 'erp-inventory-software', 'website-development'], nearby: [] },
  { slug: 'taxila', name: 'Taxila', province: 'Punjab', onsite: true, note: 'Close to our Islamabad base, we set up POS, school and clinic software for Taxila businesses and visit in person.', focus: ['pos-software', 'school-management-system', 'restaurant-management-software'], nearby: ['wah-cantt', 'hassan-abdal', 'islamabad', 'rawalpindi'] },
  { slug: 'wah-cantt', name: 'Wah Cantt', province: 'Punjab', onsite: true, note: 'We support Wah Cantt shops, restaurants and schools with POS and management software, with on-site setup.', focus: ['pos-software', 'restaurant-management-software', 'school-management-system'], nearby: ['taxila', 'hassan-abdal', 'rawalpindi'] },
  { slug: 'hassan-abdal', name: 'Hassan Abdal', province: 'Punjab', onsite: true, note: 'On the road between Attock and Islamabad, we set up POS and delivery software for Hassan Abdal businesses in person.', focus: ['pos-software', 'food-delivery-merchant-apps', 'restaurant-management-software'], nearby: ['attock', 'wah-cantt', 'taxila'] },
  { slug: 'pindi-gheb', name: 'Pindi Gheb', province: 'Punjab', onsite: true, note: 'Near Fateh Jang, we bring POS, pharmacy and mart software to Pindi Gheb businesses and visit for setup.', focus: ['pos-software', 'pharmacy-management-software', 'mart-grocery-software'], nearby: ['fateh-jang', 'attock', 'talagang'] },
  { slug: 'talagang', name: 'Talagang', province: 'Punjab', onsite: true, note: 'We set up POS, school and clinic systems for Talagang businesses, with in-person installation.', focus: ['pos-software', 'school-management-system', 'hospital-management-system'], nearby: ['chakwal', 'pindi-gheb'] },
  { slug: 'jhelum', name: 'Jhelum', province: 'Punjab', note: 'We build POS, school and clinic software for Jhelum businesses and families’ businesses run from abroad.', focus: ['pos-software', 'school-management-system', 'hospital-management-system'], nearby: ['chakwal', 'gujrat', 'rawalpindi'] },
  { slug: 'gujrat', name: 'Gujrat', province: 'Punjab', note: 'Gujrat’s furniture and fan manufacturers and its retailers use our ERP and POS software.', focus: ['erp-inventory-software', 'pos-software', 'ecommerce-development'], nearby: ['gujranwala', 'jhelum', 'sialkot'] },
  { slug: 'sargodha', name: 'Sargodha', province: 'Punjab', note: 'We build POS, school and inventory software for Sargodha traders, schools and clinics.', focus: ['pos-software', 'school-management-system', 'erp-inventory-software'], nearby: ['faisalabad', 'jhang'] },
  { slug: 'bahawalpur', name: 'Bahawalpur', province: 'Punjab', note: 'We build POS, hospital and school software for Bahawalpur businesses, delivered remotely.', focus: ['pos-software', 'hospital-management-system', 'school-management-system'], nearby: ['multan', 'rahim-yar-khan'] },
  { slug: 'abbottabad', name: 'Abbottabad', province: 'Khyber Pakhtunkhwa', note: 'Abbottabad’s schools, hotels and restaurants use our school management, POS and booking software.', focus: ['school-management-system', 'restaurant-management-software', 'website-development'], nearby: ['murree', 'islamabad', 'mansehra'] },
  { slug: 'mardan', name: 'Mardan', province: 'Khyber Pakhtunkhwa', note: 'We build POS and pharmacy software for Mardan retailers and medical stores.', focus: ['pos-software', 'pharmacy-management-software'], nearby: ['peshawar'] },
  { slug: 'sheikhupura', name: 'Sheikhupura', province: 'Punjab', note: 'We build ERP and inventory systems for Sheikhupura’s industrial units and POS for its retailers.', focus: ['erp-inventory-software', 'pos-software'], nearby: ['lahore', 'faisalabad'] },
  { slug: 'kasur', name: 'Kasur', province: 'Punjab', note: 'We build POS and inventory software for Kasur businesses, delivered remotely.', focus: ['pos-software', 'erp-inventory-software'], nearby: ['lahore'] },
  { slug: 'jhang', name: 'Jhang', province: 'Punjab', note: 'We build POS, school and clinic software for Jhang businesses.', focus: ['pos-software', 'school-management-system'], nearby: ['faisalabad', 'sargodha'] },
  { slug: 'rahim-yar-khan', name: 'Rahim Yar Khan', province: 'Punjab', note: 'We build POS, inventory and hospital software for Rahim Yar Khan businesses.', focus: ['pos-software', 'erp-inventory-software', 'hospital-management-system'], nearby: ['bahawalpur'] },
  { slug: 'dera-ghazi-khan', name: 'Dera Ghazi Khan', province: 'Punjab', note: 'We build POS and school software for Dera Ghazi Khan businesses.', focus: ['pos-software', 'school-management-system'], nearby: ['multan'] },
  { slug: 'kohat', name: 'Kohat', province: 'Khyber Pakhtunkhwa', note: 'We build POS and pharmacy software for Kohat businesses.', focus: ['pos-software', 'pharmacy-management-software'], nearby: ['peshawar'] },
  { slug: 'mansehra', name: 'Mansehra', province: 'Khyber Pakhtunkhwa', note: 'We build POS, school and hotel software for Mansehra businesses.', focus: ['pos-software', 'school-management-system'], nearby: ['abbottabad'] },
  { slug: 'murree', name: 'Murree', province: 'Punjab', note: 'Murree’s hotels and restaurants use our restaurant POS, booking websites and online ordering.', focus: ['restaurant-management-software', 'website-development'], nearby: ['islamabad', 'abbottabad'] },
  { slug: 'sukkur', name: 'Sukkur', province: 'Sindh', note: 'We build POS and inventory software for Sukkur traders, delivered remotely.', focus: ['pos-software', 'erp-inventory-software'], nearby: ['hyderabad'] },
  { slug: 'mirpur-ajk', name: 'Mirpur (AJK)', province: 'Azad Jammu & Kashmir', note: 'Many Mirpur businesses are run by families abroad. We build POS, real estate and owner dashboards they can check from the UK or Gulf.', focus: ['pos-software', 'real-estate-software', 'website-development'], nearby: ['jhelum', 'islamabad'] },
  { slug: 'muzaffarabad', name: 'Muzaffarabad', province: 'Azad Jammu & Kashmir', note: 'We build POS, school and website solutions for Muzaffarabad businesses.', focus: ['pos-software', 'school-management-system', 'website-development'], nearby: ['abbottabad', 'islamabad'] },
  { slug: 'gilgit', name: 'Gilgit', province: 'Gilgit-Baltistan', note: 'We build hotel booking websites, restaurant POS and tourism apps for Gilgit-Baltistan businesses.', focus: ['website-development', 'restaurant-management-software', 'mobile-app-development'], nearby: [] },
]

export const serviceBySlug = (s: string) => SERVICES.find((x) => x.slug === s)
export const cityBySlug = (s: string) => CITIES.find((x) => x.slug === s)

export const HOME_FAQ: FaqItem[] = [
  { q: 'What does Zenith Pulse do?', a: 'Zenith Pulse is a software house in Pakistan. We build POS systems, restaurant, pharmacy, hospital, school, real estate and mart software, ERP, delivery and merchant apps, mobile apps, websites and AI chatbots.' },
  { q: 'Which cities do you serve?', a: 'All of Pakistan. We visit clients in person in Islamabad, Rawalpindi, Attock, Fateh Jang, Chakwal, Taxila and Wah Cantt, and serve Lahore, Karachi, Faisalabad, Sialkot, Multan, Peshawar and every other city remotely with on-site visits for larger rollouts.' },
  { q: 'How long does a typical project take?', a: 'Setting up our POS or management software takes days. Custom apps and websites usually take 4 to 8 weeks, and larger platforms 2 to 3 months, with weekly demos throughout.' },
  { q: 'How much does software cost?', a: 'It depends on the scope. Ready-made systems such as POS have a setup fee and a small monthly fee; custom projects are quoted after a free consultation. Message us on WhatsApp for a quote.' },
  { q: 'Do you provide support after launch?', a: 'Yes. Every project includes free support after launch, then monthly plans for updates, hosting and new features.' },
  { q: 'Do you work with clients outside Pakistan?', a: 'Yes. We have a presence in Dammam, Saudi Arabia, and work with clients in the Gulf, UK and elsewhere.' },
]
