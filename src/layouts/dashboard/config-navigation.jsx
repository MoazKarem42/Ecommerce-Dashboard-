import { Icon } from '@iconify/react';
import { useMemo } from 'react';

import { paths } from 'src/routes/paths';

import { useTranslate } from 'src/locales';

import { useAuthContext } from 'src/auth/hooks';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }} />
  // OR
  // <Iconify icon="fluent:mail-24-filled" />
  // https://icon-sets.iconify.design/solar/
  // https://www.streamlinehq.com/icons
);

const iconName = (name) => <Icon icon={name} style={{ width: 16, height: 16 }} />;

const ICONS = {
  // Original icons
  job: icon('ic_job'),
  blog: icon('ic_blog'),
  chat: icon('ic_chat'),
  mail: icon('ic_mail'),
  user: icon('ic_user'),
  file: icon('ic_file'),
  lock: icon('ic_lock'),
  tour: icon('ic_tour'),
  order: icon('ic_order'),
  label: icon('ic_label'),
  blank: icon('ic_blank'),
  kanban: icon('ic_kanban'),
  folder: icon('ic_folder'),
  banking: icon('ic_banking'),
  booking: icon('ic_booking'),
  invoice: icon('ic_invoice'),
  product: icon('ic_product'),
  calendar: icon('ic_calendar'),
  disabled: icon('ic_disabled'),
  external: icon('ic_external'),
  menuItem: icon('ic_menu_item'),
  analytics: icon('ic_analytics'),
  dashboard: icon('ic_dashboard'),
  setting: icon('ic_setting'),
  option: icon('ph:option-fill'),
  stock: icon('healthicons:stock-out'),

  applications: iconName('proicons:apps-add'),

  // Dark mode
  darkMode: iconName('material-symbols:dark-mode'),

  // Main Menu icons
  home: iconName('si:dashboard-line'),
  clinics: iconName('solar:hospital-outline'),
  doctors: iconName('healthicons:doctor-outline'),
  patients: iconName('solar:users-group-rounded-outline'),
  users: iconName('teenyicons:users-outline'),
  groups: iconName('ph:users-three'),
  appointments: iconName('ri:todo-line'),
  prescriptions: iconName('healthicons:rx-outline'),
  medicalRecords: iconName('solar:clipboard-text-outline'),
  reminders: iconName('solar:bell-bing-outline'),
  services: iconName('solar:medical-kit-outline'),
  invoices: iconName('solar:bill-list-outline'),
  payments: iconName('solar:card-2-outline'),
  expenses: iconName('solar:wallet-money-outline'),
  assignees: iconName('clarity:assign-user-line'),
  branches: iconName('fluent:branch-16-regular'),

  leads: iconName('icon-park-outline:appointment'),
  customers: iconName('tabler:users'),
  communication: iconName('bx:chat'),
  todoList: iconName('mingcute:to-do-line'),
  campaigns: iconName('material-symbols-light:campaign-outline'),
  activities: iconName('nrk:live-activity'),
  reports: iconName('streamline-plump:file-report-remix'),
  aiAgents: iconName('mingcute:ai-line'),
  leadsScraper: iconName('ri:book-ai-line'),
  settings: iconName('tdesign:setting'),

  // Active icons
  homeActive: iconName('si:dashboard-fill'),
  clinicsActive: iconName('solar:hospital-bold'),
  doctorsActive: iconName('healthicons:doctor'),
  patientsActive: iconName('solar:users-group-rounded-bold'),
  usersActive: iconName('teenyicons:users-solid'),
  groupsActive: iconName('ph:users-three-fill'),
  appointmentsActive: iconName('ri:todo-fill'),
  prescriptionsActive: iconName('healthicons:rx'),
  medicalRecordsActive: iconName('solar:clipboard-medical-bold'),
  remindersActive: iconName('solar:bell-bing-bold'),
  servicesActive: iconName('solar:medical-kit-bold'),
  invoicesActive: iconName('solar:bill-list-bold'),
  paymentsActive: iconName('solar:card-2-bold'),
  expensesActive: iconName('solar:wallet-money-bold'),
  leadsActive: iconName('icon-park-solid:appointment'),
  customersActive: iconName('tabler:users-group'),
  branchesActive: iconName('fluent:branch-16-filled'),

  assigneesActive: iconName('clarity:assign-user-solid'),
  communicationActive: iconName('bxs:chat'),
  todoListActive: iconName('mingcute:to-do-fill'),
  campaignsActive: iconName('material-symbols-light:campaign'),
  activitiesActive: iconName('nrk:live-activity-active'),
  reportsActive: iconName('streamline-plump:file-report-solid'),
  aiAgentsActive: iconName('mingcute:ai-fill'),
  leadsScraperActive: iconName('ri:book-ai-fill'),
  settingsActive: iconName('tdesign:setting-filled'),
  knowledgeBank: iconName('tdesign:data-base'),

  adsManagement: iconName('carbon:ibm-federated-api-management'),
  adsManagementActive: iconName('carbon:ibm-federated-api-management'),

  contentPublish: iconName('mdi:publish'),
  contentPublishActive: iconName('mdi:publish'),

  brands: iconName('solar:tag-outline'),
  brandsActive: iconName('solar:tag-bold'),
  categories: iconName('solar:folder-with-files-outline'),
  categoriesActive: iconName('solar:folder-with-files-bold'),
  products: iconName('solar:box-outline'),
  productsActive: iconName('solar:box-bold'),
  orders: iconName('solar:bill-list-outline'),
  ordersActive: iconName('solar:bill-list-bold'),
  coupons: iconName('solar:ticket-sale-outline'),
  couponsActive: iconName('solar:ticket-sale-bold'),
  about: iconName('solar:info-circle-outline'),
  aboutActive: iconName('solar:info-circle-bold'),
  contact: iconName('solar:letter-outline'),
  contactActive: iconName('solar:letter-bold'),
};

// ----------------------------------------------------------------------

export function useNavData() {
  const { t } = useTranslate();
  const { user } = useAuthContext();

  const ordersList = useMemo(
    () => ({
      title: t('navigation.orders') || 'Orders',
      path: paths.dashboard.orders.root,
      icon: ICONS.orders,
      iconActive: ICONS.ordersActive,
    }),
    [t]
  );

  const productsList = useMemo(
    () => ({
      title: t('navigation.products') || 'Products',
      path: paths.dashboard.products.root,
      icon: ICONS.products,
      iconActive: ICONS.productsActive,
    }),
    [t]
  );

  const usersList = useMemo(
    () => ({
      title: t('navigation.users'),
      path: paths.dashboard.users.root,
      icon: ICONS.users,
      iconActive: ICONS.usersActive,
    }),
    [t]
  );

  const brandsList = useMemo(
    () => ({
      title: t('navigation.brands'),
      path: paths.dashboard.brands.root,
      icon: ICONS.brands,
      iconActive: ICONS.brandsActive,
    }),
    [t]
  );

  const couponsList = useMemo(
    () => ({
      title: t('navigation.coupons') || 'Coupons',
      path: paths.dashboard.coupons.root,
      icon: ICONS.coupons,
      iconActive: ICONS.couponsActive,
    }),
    [t]
  );

  const categoriesList = useMemo(
    () => ({
      title: t('navigation.categories'),
      path: paths.dashboard.categories.root,
      icon: ICONS.categories,
      iconActive: ICONS.categoriesActive,
    }),
    [t]
  );

  const aboutList = useMemo(
    () => ({
      title: t('navigation.about') || 'About Us',
      path: paths.dashboard.about.root,
      icon: ICONS.about,
      iconActive: ICONS.aboutActive,
    }),
    [t]
  );

  const contactList = useMemo(
    () => ({
      title: t('navigation.contact') || 'Contact Messages',
      path: paths.dashboard.contact.root,
      icon: ICONS.contact,
      iconActive: ICONS.contactActive,
    }),
    [t]
  );

  const settingsList = useMemo(
    () => ({
      title: t('navigation.settings') || 'Store Settings',
      path: paths.dashboard.settings.root,
      icon: ICONS.settings,
      iconActive: ICONS.settingsActive,
    }),
    [t]
  );

  const data = useMemo(
    () => [
      {
        subheader: t('mainMenu') || 'Main Menu',
        items: [
          {
            title: t('navigation.homeDashboard') || t('navigation.dashboard') || 'Dashboard',
            path: paths.dashboard.root,
            icon: ICONS.home,
            iconActive: ICONS.homeActive,
          },
          ordersList,
          productsList,
          categoriesList,
          brandsList,
          couponsList,
          usersList,
          aboutList,
          contactList,
          settingsList,
        ],
      },
    ],
    [t, ordersList, productsList, categoriesList, brandsList, couponsList, usersList, aboutList, contactList, settingsList]
  );

  return data;
}
