const ROOTS = {
  AUTH: '/auth',
  AUTH_DEMO: '/auth-demo',
  DASHBOARD: '/', // dashboard
};

// ----------------------------------------------------------------------

export const paths = {
  maintenance: '/maintenance',
  page403: '/403',
  page404: '/404',
  page500: '/500',

  // AUTH
  auth: {
    jwt: {
      login: `${ROOTS.AUTH}/jwt/login`,
      forgotPassword: `${ROOTS.AUTH}/jwt/forgot-password`,
      otp: `${ROOTS.AUTH}/jwt/otp`,
      changePassword: `${ROOTS.AUTH}/jwt/change-password`,
    },
  },
  authDemo: {
    classic: {
      login: `${ROOTS.AUTH_DEMO}/classic/login`,
    },
  },
  // DASHBOARD
  dashboard: {
    root: ROOTS.DASHBOARD,
    homeDashboard: {
      root: ROOTS.DASHBOARD,
    },
    clinics: {
      root: '/clinics',
      details: (id) => `/clinics/${id}`,
      settings: '/clinics/settings',
    },
    clinicSettings: {
      root: '/clinics/settings',
    },
    user: {
      root: '/user',
      details: (id) => `/user/${id}`,
    },
    communications: {
      root: '/communications',
    },

    contentPublish: {
      root: '/content-publish',
      facebook: '/content-publish/facebook',
      insights: (postId) => `/content-publish/facebook/insights/${postId}`,
      comments: (postId) => `/content-publish/facebook/comments/${postId}`,
      instagram: {
        root: '/content-publish/instagram',
        insights: (postId) => `/content-publish/instagram/insights/${postId}`,
        comments: (postId) => `/content-publish/instagram/comments/${postId}`,
      },
    },
    chats: {
      root: '/chats',
      create: `/chats/create`,
    },
    users: {
      root: '/users',
      details: (id) => `/users/${id}`,
    },

    groups: {
      root: '/groups',
      details: (id) => `/groups/${id}`,
    },
    appointments: {
      root: '/appointments',
      details: (id) => `/appointments/${id}`,
    },
    prescriptions: {
      root: '/prescriptions',
      details: (id) => `/prescriptions/${id}`,
    },
    medicalRecords: {
      root: '/medical-records',
      details: (id) => `/medical-records/${id}`,
    },
    reminders: {
      root: '/reminders',
      due: '/reminders/due',
      details: (id) => `/reminders/${id}`,
    },
    services: {
      root: '/services',
      details: (id) => `/services/${id}`,
    },
    invoices: {
      root: '/invoices',
      details: (id) => `/invoices/${id}`,
    },
    payments: {
      root: '/payments',
      details: (id) => `/payments/${id}`,
    },
    expenses: {
      root: '/expenses',
      details: (id) => `/expenses/${id}`,
    },

    adsManagement: {
      root: '/ads-management',
      listAccounts: '/ads-management',
      campaigns: (adAccountId) => `/ads-management/${adAccountId}/campaigns`,
      details: (adAccountId, campaign) => `/ads-management/${adAccountId}/campaigns/${campaign}`,
      ads: (adAccountId, campaign) => `/ads-management/${adAccountId}/campaigns/${campaign}/ads`,
      viewLead: (adAccountId, campaign) => `/ads-management/${adAccountId}/campaigns/${campaign}/ads/view-lead`,
    },

    branches: {
      root: '/branches',
      details: (id) => `/branches/${id}`,
    },
    doctors: {
      root: '/doctors',
      details: (id) => `/doctors/${id}`,
    },
    patients: {
      root: '/patients',
      details: (id) => `/patients/${id}`,
    },
    leads: {
      root: '/leads',
      details: (id) => `/leads/${id}`,
    },

    customers: {
      root: '/customers',
    },

    assignees: {
      root: '/assignees',
      details: (id) => `/assignees/${id}`,
    },

    todoList: {
      root: '/todolist',
      details: (id) => `/todolist/${id}`,
    },

    campaigns: {
      email: {
        root: `/campaigns/email`,
        details: (id) => `/campaigns/email/${id}`,
        templates: {
          root: `/campaigns/email/templates`,
          details: (id) => `/campaigns/email/templates/${id}`,
        },
        mailingList: `/campaigns/email/mailingList`,
        recipients: `/campaigns/email/recipients`,
        reports: `/campaigns/email/reports`,
        settings: `/campaigns/email/settings`,
      },
      whatsapp: {
        root: `/campaigns/whatsapp`,
        whatsappLists: `/campaigns/whatsapp/list`,
        details: (id) => `/campaigns/whatsapp/${id}`,
        templates: {
          root: `/campaigns/whatsapp/templates`,
          create: `/campaigns/whatsapp/templates/create`,
          details: (id) => `/campaigns/whatsapp/templates/${id}`,
        },
      },
    },

    knowledgeBank: {
      root: '/knowledge-bank',
      details: (id) => `/knowledge-bank/clinic-doctors/${id}`,
      knowledgeBase: '/knowledge-bank/knowledge-base',
      clinicDoctors: '/knowledge-bank/clinic-doctors',
      offersList: '/knowledge-bank/offers-list',
    },

    activities: {
      root: '/activities',
      details: (id) => `/activities/${id}`,
    },

    reports: {
      root: '/reports',
      details: (id) => `/reports/${id}`,
    },
    aiCallAgent: {
      root: '/ai-agent',
    },

    leadsScraper: {
      root: '/leads-scraper',
      details: (id) => `/leads-scraper/${id}`,
    },

    settings: {
      root: '/settings',
      accountSettings: {
        root: '/settings/account',
      },
      websiteSettings: {
        root: '/settings/website',
      },
    },

    accounting: {
      invoices: {
        root: '/accounting/invoices',

      }
    },
 

   
 

    setting: {
      root: `/setting`,
    },
  },
};
