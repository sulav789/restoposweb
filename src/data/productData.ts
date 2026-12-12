import { SITE_CONFIG } from '@/config/site';
import type {
  DocResource,
  FaqItem,
  FeatureModule,
  ScreenshotAsset,
  TechStackItem,
} from '@/types';

export const SCREENSHOT_ASSETS: ScreenshotAsset[] = [
  {
    id: 'dashboard',
    number: '01',
    title: 'Screenshot 01 — Main Dashboard',
    shortTitle: 'Main Dashboard',
    moduleName: 'Dashboard',
    src: `${SITE_CONFIG.screenshotsDir}/dashboard.png`,
    alt: 'Main Dashboard screen of Restaurant POS & Management System showing overview after login',
    caption: 'Fixed management dashboard displayed immediately after staff authentication.',
    captureInstruction: 'Show the application’s main dashboard after login.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'pos-interface',
    number: '02',
    title: 'Screenshot 02 — POS Interface',
    shortTitle: 'POS Interface',
    moduleName: 'POS',
    src: `${SITE_CONFIG.screenshotsDir}/pos-interface.png`,
    alt: 'Point of Sale order-taking and product-selection interface',
    caption: 'Touch-ready Dine-in & Takeaway order screen with category filtering, search, sizes, and add-ons.',
    captureInstruction: 'Show the main order-taking and product-selection screen.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'table-management',
    number: '03',
    title: 'Screenshot 03 — Table Management',
    shortTitle: 'Table Management',
    moduleName: 'Tables',
    src: `${SITE_CONFIG.screenshotsDir}/table-management.png`,
    alt: 'Visual restaurant table management overview with status indicators',
    caption: 'Color-coded Available, Occupied, and Reserved table views with order transfer and merge controls.',
    captureInstruction: 'Show the restaurant table overview and table statuses.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'menu-management',
    number: '04',
    title: 'Screenshot 04 — Menu Management',
    shortTitle: 'Menu Management',
    moduleName: 'Menu',
    src: `${SITE_CONFIG.screenshotsDir}/menu-management.png`,
    alt: 'Menu items, categories, sizes, and add-ons management screen',
    caption: 'Single-menu category editor with separate Dine-in and Takeaway pricing, sizes, and add-ons.',
    captureInstruction: 'Show the menu items, categories, and management interface.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'order-management',
    number: '05',
    title: 'Screenshot 05 — Order Management',
    shortTitle: 'Order Management',
    moduleName: 'Orders',
    src: `${SITE_CONFIG.screenshotsDir}/order-management.png`,
    alt: 'Order list and details interface with YYYYMMDD-NNN order tracking',
    caption: 'Daily YYYYMMDD-NNN order queue with pending, preparing, completed, and cancelled status tracking.',
    captureInstruction: 'Show the order list or order details interface.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'billing-payments',
    number: '06',
    title: 'Screenshot 06 — Billing and Payments',
    shortTitle: 'Billing and Payments',
    moduleName: 'Billing',
    src: `${SITE_CONFIG.screenshotsDir}/billing-payments.png`,
    alt: 'Billing screen with split bills, discounts, and multi-method payments',
    caption: 'Split bills, PIN-authorized discounts, Cash/Fonepay/eSewa/Khalti splits, PDF invoices, and thermal printing.',
    captureInstruction: 'Show the billing screen and payment interface.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'sales-reports',
    number: '07',
    title: 'Screenshot 07 — Sales Reports',
    shortTitle: 'Sales Reports',
    moduleName: 'Reports',
    src: `${SITE_CONFIG.screenshotsDir}/sales-reports.png`,
    alt: 'Daily, weekly, and monthly sales reports and SVG analytics view',
    caption: 'Daily, Weekly, and Monthly analytics with SVG charts plus PDF and .xlsx Excel exports.',
    captureInstruction: 'Show the analytics and reporting dashboard.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'user-management',
    number: '08',
    title: 'Screenshot 08 — User Management',
    shortTitle: 'User Management',
    moduleName: 'Users & RBAC',
    src: `${SITE_CONFIG.screenshotsDir}/user-management.png`,
    alt: 'User accounts and role-based access control interface',
    caption: 'Local user accounts across Admin, Manager, Cashier, and Waiter roles with per-user permissions.',
    captureInstruction: 'Show the user accounts and role management interface.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'backup-restore',
    number: '09',
    title: 'Screenshot 09 — Backup and Restore',
    shortTitle: 'Backup and Restore',
    moduleName: 'Backup',
    src: `${SITE_CONFIG.screenshotsDir}/backup-restore.png`,
    alt: 'Local SQLite backup and integrity-checked restore interface',
    caption: 'Automatic daily snapshots, manual backups, SHA-256 verification, and confirmation-gated restore.',
    captureInstruction: 'Show the backup and restoration interface.',
    aspectRatio: '16 / 10',
  },
  {
    id: 'application-settings',
    number: '10',
    title: 'Screenshot 10 — Application Settings',
    shortTitle: 'Application Settings',
    moduleName: 'Settings',
    src: `${SITE_CONFIG.screenshotsDir}/application-settings.png`,
    alt: 'Application settings screen for restaurant profile, printer, and theme',
    caption: 'Restaurant profile, service charge configuration, 58mm/80mm printer settings, and Light/Dark theme.',
    captureInstruction: 'Show the settings interface.',
    aspectRatio: '16 / 10',
  },
];

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: 'pos-workflow',
    eyebrow: '01 · Point of Sale & Kitchen Workflow',
    title: 'Fast Dine-in and Takeaway ordering without clutter.',
    description:
      'Staff take orders using names-and-prices-only item cards, category filters, and manual search. Supports Small, Medium, and Large size variants, add-ons, optional customer contact details, editing pending orders before sending to kitchen, and manual Send to Kitchen.',
    highlights: [
      'Separate Dine-in & Takeaway pricing per item, size, and add-on',
      'Atomic YYYYMMDD-NNN daily order sequence generated in SQLite',
      'Order status tracking: pending, preparing, completed, cancelled',
    ],
    screenshotId: 'pos-interface',
    layout: 'text-left',
    architectureSource: 'README.md & ARCHITECTURE.md · Stage 3 (orderService.ts)',
  },
  {
    id: 'table-management',
    eyebrow: '02 · Visual Table Management',
    title: 'Live floor visibility with table transfer and order merging.',
    description:
      'Configure your dining room table count and inspect color-coded table statuses at a glance (Available, Occupied, Reserved). Move active parties between tables or combine multiple table orders safely inside atomic database transactions.',
    highlights: [
      'Configurable table count and full table CRUD',
      'Order transfer across tables without losing line items',
      'Order merging across tables for combined group bills',
    ],
    screenshotId: 'table-management',
    layout: 'text-right',
    architectureSource: 'ARCHITECTURE.md · Stage 3 (tableService.ts)',
  },
  {
    id: 'menu-management',
    eyebrow: '03 · Menu & Category Management',
    title: 'Structured single-menu control tailored for Nepalese dining.',
    description:
      'Organize food categories, base menu items, size tiers, and extra toppings in one place. First launch initializes editable sample Nepalese restaurant data so teams can test workflows immediately or replace it with their own menu.',
    highlights: [
      'Single-menu categories with independent Dine-in & Takeaway rates',
      'Per-item size variants (Small, Medium, Large) and add-ons',
      'Immutable order_items snapshots protect historical invoices when prices change',
    ],
    screenshotId: 'menu-management',
    layout: 'text-left',
    architectureSource: 'ARCHITECTURE.md · Stage 2 (menuService.ts)',
  },
  {
    id: 'billing-printing',
    eyebrow: '04 · Billing, Split Bills & Thermal Printing',
    title: 'Split bills, QR payment tracking, PDF invoices, and 58mm/80mm receipts.',
    description:
      'Generate fixed-layout PDF invoices or print and reprint 58mm and 80mm thermal receipts through Electron’s native printer pipeline. Supports equal and item-level split bills, Manager/Admin PIN discount overrides, and multi-method split payments with exact-sum validation.',
    highlights: [
      'Split payments across Cash, Fonepay QR, eSewa QR, and Khalti QR (manual staff confirmation)',
      'Deterministic offline PDF invoices generated locally via PDFKit',
      'Printer discovery via getPrintersAsync() with explicit printer error reporting',
    ],
    screenshotId: 'billing-payments',
    layout: 'full-width',
    architectureSource: 'ARCHITECTURE.md · Stage 4 (billingService.ts & printerService.ts)',
  },
  {
    id: 'reports-cash',
    eyebrow: '05 · Dashboard, Reports & Cash Balance',
    title: 'Clear daily numbers, SVG charts, Excel exports, and cash variance.',
    description:
      'Review Daily, Weekly, and Monthly sales breakdowns directly on the Management Dashboard and Reports module. Export structured .xlsx workbooks via ExcelJS or PDF reports via PDFKit, and reconcile daily opening, expected, and closing cash balances.',
    highlights: [
      'Built-in SVG sales and payment method visualizations',
      'Offline .xlsx Excel and .pdf report exports matching SQLite records',
      'Daily cash_sessions tracking for opening, expected, closing, and variance',
    ],
    screenshotId: 'sales-reports',
    layout: 'text-right',
    architectureSource: 'ARCHITECTURE.md · Stage 5 (reportService.ts & cashService.ts)',
  },
  {
    id: 'users-rbac',
    eyebrow: '06 · Authentication & Role Permissions',
    title: 'Quick PIN sign-in with Main-Process RBAC enforcement.',
    description:
      'Starts with a one-time Admin setup wizard. Staff sign in via 4–6 digit Quick PIN or Username + Password, backed by salted scrypt hashes and timing-safe comparison. Every IPC request is authorized in the Electron Main Process across four roles and per-user permissions.',
    highlights: [
      'Four built-in roles: Admin, Manager, Cashier, Waiter',
      'Per-user granular permissions enforced in Main Process IPC handlers',
      'Local HMAC pin_lookup_digest + scryptSync password and PIN security',
    ],
    screenshotId: 'user-management',
    layout: 'text-left',
    architectureSource: 'ARCHITECTURE.md · Stage 1 (authService.ts)',
  },
  {
    id: 'backup-settings',
    eyebrow: '07 · Backups, Restore & Settings',
    title: 'Automatic daily backups and verifiable local recovery.',
    description:
      'Protects local data with automatic daily backups at startup and on-demand manual backups via SQLite VACUUM INTO. Every backup records a SHA-256 checksum, passes PRAGMA integrity_check before restore, and captures a pre-restore safety snapshot.',
    highlights: [
      'Confirmation-gated restore with pre-restore safety snapshot',
      'Configure restaurant profile, service charge, 58mm/80mm width, and theme',
      'Light and Dark interface modes persisted in local SQLite settings',
    ],
    screenshotId: 'backup-restore',
    layout: 'text-right',
    architectureSource: 'ARCHITECTURE.md · Stage 6 (backupService.ts & settingsService.ts)',
  },
];

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    id: 'electron',
    name: 'Electron',
    version: 'v45 (^45.6.1)',
    role: 'Desktop Shell & Thermal Printing',
    description:
      'Runs the single-device desktop runtime and 3-layer IPC architecture (Main, Preload contextBridge, Renderer), including BrowserWindow thermal receipt printing.',
    category: 'Runtime',
  },
  {
    id: 'react',
    name: 'React',
    version: 'v19 (^19.1.0)',
    role: 'Renderer Interface',
    description:
      'Powers the touch-ready POS, Tables, Orders, Billing, Menu, Reports, Cash, Users, Settings, and Backup screens inside the Electron renderer.',
    category: 'Frontend',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    version: 'v5.8 (^5.8.3)',
    role: 'Strict Type Safety',
    description:
      'Enforces strict typing across Main Process services, Preload IPC bridges, shared domain models, money calculation helpers, and Renderer components.',
    category: 'Frontend',
  },
  {
    id: 'vite',
    name: 'Vite',
    version: 'v6.3 (^6.3.5)',
    role: 'Renderer Bundler',
    description:
      'Compiles and bundles the React renderer with @shared path aliasing and fast local development builds.',
    category: 'Frontend',
  },
  {
    id: 'sqlite',
    name: 'SQLite (node:sqlite)',
    version: 'Built-in DatabaseSync',
    role: 'Offline ACID Persistence',
    description:
      'Built directly into Node.js 24 / Electron 45—eliminating native C++ compilation on Windows while supporting WAL mode, foreign keys, and VACUUM INTO backups.',
    category: 'Storage',
  },
  {
    id: 'nodejs',
    name: 'Node.js & Crypto',
    version: 'v24 types (^24.9.0)',
    role: 'Main Process & Auth Hashing',
    description:
      'Executes all business rules, atomic order sequencing, scryptSync + timingSafeEqual authentication, and node:test integration suites in the Main Process.',
    category: 'Runtime',
  },
  {
    id: 'pdfkit',
    name: 'PDFKit',
    version: 'v0.17 (^0.17.1)',
    role: 'Offline PDF Invoices & Reports',
    description:
      'Generates deterministic, fixed-layout PDF invoices and Daily/Weekly/Monthly sales reports entirely offline without browser print quirks.',
    category: 'Documents & Testing',
  },
  {
    id: 'exceljs',
    name: 'ExcelJS',
    version: 'v4.4 (^4.4.0)',
    role: '.xlsx Workbook Export',
    description:
      'Creates structured Excel (.xlsx) sales and accounting exports directly from local SQLite records.',
    category: 'Documents & Testing',
  },
];

export const DOC_RESOURCES: DocResource[] = [
  {
    id: 'readme',
    title: 'Project Overview & Run Commands',
    fileName: 'README.md',
    description:
      'Summarizes core capabilities and lists npm commands for installing, typechecking, building, testing, and launching the desktop app.',
    url: SITE_CONFIG.docs.readme,
    category: 'Documentation',
  },
  {
    id: 'architecture',
    title: 'Architecture & Schema Specification',
    fileName: 'ARCHITECTURE.md',
    description:
      'Documents the 3-layer Electron IPC design, 15 SQLite tables, module tree, excluded scope boundaries, and 7-stage plan.',
    url: SITE_CONFIG.docs.architecture,
    category: 'Documentation',
  },
  {
    id: 'package-json',
    title: 'Dependencies & NSIS Installer Config',
    fileName: 'package.json',
    description:
      'Defines package scripts, verified Electron/React/PDFKit/ExcelJS versions, and electron-builder Windows x64 NSIS settings.',
    url: SITE_CONFIG.docs.packageJson,
    category: 'Build & Config',
  },
  {
    id: 'vite-config',
    title: 'Renderer Vite Configuration',
    fileName: 'vite.config.ts',
    description:
      'Configures the React renderer build root (src/renderer), output directory (dist), and @shared module resolution.',
    url: SITE_CONFIG.docs.viteConfig,
    category: 'Build & Config',
  },
  {
    id: 'releases',
    title: 'GitHub Releases & Tag History',
    fileName: 'Releases',
    description:
      'View published version tags, release dates, release notes, and future Windows NSIS installer binaries.',
    url: SITE_CONFIG.github.releasesUrl,
    category: 'Repository',
  },
  {
    id: 'issues',
    title: 'Issue Tracker & Bug Reports',
    fileName: 'GitHub Issues',
    description:
      'Report bugs, request improvements, or inspect known issues directly on the public GitHub repository.',
    url: SITE_CONFIG.github.issuesUrl,
    category: 'Repository',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-it',
    question: 'What is Restaurant POS & Management System?',
    answer:
      'It is a single-device, offline-first Windows desktop Point of Sale and restaurant management application tailored for the Nepalese hospitality market (fine dining, casual dining, cafes, fast food, and bakeries), using NPR (Rs. / NPR) currency and an English interface.',
    sourceRef: 'README.md & ARCHITECTURE.md §1',
  },
  {
    id: 'is-it-free-open-source',
    question: 'Is it free and open source?',
    answer:
      'The project is hosted publicly on GitHub at sulav789/Restaurant-POS-and-Management-System. At present, the repository publishes README.md, ARCHITECTURE.md, and build configurations, while no formal open-source LICENSE file or full src/ tree has been added to the public repository yet.',
    sourceRef: 'GitHub Repository Inspection',
  },
  {
    id: 'require-internet',
    question: 'Does it require an internet connection?',
    answer:
      'No. As documented in ARCHITECTURE.md, the desktop application is designed with zero internet dependency—no cloud sync, remote database, or external APIs. Note that QR payment options (Fonepay, eSewa, Khalti) record manual staff confirmation locally rather than calling live payment gateways.',
    sourceRef: 'ARCHITECTURE.md §1 & §4',
  },
  {
    id: 'where-data-stored',
    question: 'Where is restaurant data stored?',
    answer:
      'All restaurant settings, menus, users, orders, bills, payments, cash sessions, and backup metadata are stored locally on the device inside a SQLite database using Node/Electron built-in node:sqlite (DatabaseSync) in WAL mode with foreign keys enabled.',
    sourceRef: 'README.md & ARCHITECTURE.md §2, §4',
  },
  {
    id: 'how-to-install',
    question: 'How do I install it on Windows?',
    answer:
      'Download the Windows 64-bit setup file from the Download section (available via the Google Drive setup link and future GitHub Releases NSIS .exe assets), then run the installer wizard. The NSIS package supports choosing a custom install directory and creating Desktop/Start Menu shortcuts.',
    sourceRef: 'README.md & package.json (build.win / build.nsis)',
  },
  {
    id: 'how-to-update',
    question: 'How do application updates affect existing restaurant data?',
    answer:
      'The electron-builder NSIS configuration explicitly sets deleteAppDataOnUninstall: false so local application data is preserved on uninstall. Because no auto-updater server is configured, always create a manual backup before upgrading or reinstalling.',
    sourceRef: 'package.json (build.nsis.deleteAppDataOnUninstall)',
  },
  {
    id: 'how-to-backup',
    question: 'How do I back up and restore restaurant data?',
    answer:
      'The Backup & Restore module creates automatic daily backups on startup and supports manual backups using SQLite VACUUM INTO with SHA-256 checksums. Restores run PRAGMA integrity_check, require confirmation, and automatically create a pre-restore safety snapshot first.',
    sourceRef: 'README.md & ARCHITECTURE.md §4, §6',
  },
  {
    id: 'what-is-excluded',
    question: 'What features are intentionally NOT included?',
    answer:
      'ARCHITECTURE.md explicitly scopes out inventory/ingredient tracking, supplier management, payroll, waiter tips/commissions, loyalty points, online delivery, reservation booking management, Kitchen Display System (KDS), printed KOT, automatic tax calculations, refunds, multi-branch support, and multi-device sync.',
    sourceRef: 'ARCHITECTURE.md §1 (Strictly Excluded Modules)',
  },
  {
    id: 'report-bugs-contribute',
    question: 'Where can I report bugs or contribute?',
    answer:
      'Bugs and feature feedback can be submitted on the GitHub Issues page. Because a CONTRIBUTING.md guide and LICENSE file are not yet published in the repository, check the repository or open an issue to coordinate before submitting pull requests.',
    sourceRef: 'GitHub Repository (has_issues: true, has_pull_requests: true)',
  },
];

export const EXCLUDED_MODULES_NOTE = [
  'Inventory & ingredient tracking',
  'Kitchen Display System (KDS) & printed KOT',
  'Automatic tax calculations & refunds',
  'Multi-device sync & multi-branch management',
  'Online delivery & loyalty points',
  'Payroll & waiter commissions/tips',
];
