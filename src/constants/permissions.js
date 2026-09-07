// Permissions constants using only codenames (e.g., "view_appointment")
// Generated from updated backend permission report (Pasted_Text_1765277913824.txt)

export const permissions = {
  // Appointment Management
  appointments: {
    add: 'add_appointment',
    change: 'change_appointment',
    delete: 'delete_appointment',
    export: 'export_appointments',
    reschedule: 'reschedule_appointments',
    // Internal scope permissions (used in list_appointments, view_appointment, etc.)
    viewOwn: 'view_own_appointments',
    viewOrg: 'view_org_appointments',
    viewGroup: 'view_group_appointments',
  },

  // Activities / Logs
  activities: {
    viewLogs: 'view_logs',
    filterLogsByCategory: 'filter_logs_by_category',
    filterLogsByCategory: 'filter_logs_by_category',
  },

  // Branch Management
  branches: {
    view: 'view_branch',
    add: 'add_branch',
    change: 'change_branch',
    delete: 'delete_branch',
  },

  // Department Management
  departments: {
    view: 'view_department',
    add: 'add_department',
    change: 'change_department',
    delete: 'delete_department',
  },

  // Notes Management
  conversationNotes: {
    view: 'view_conversationnote',
    add: 'add_conversationnote',
    change: 'change_conversationnote',
    delete: 'delete_conversationnote',
    change: 'change_conversationnote',
    delete: 'delete_conversationnote',
  },

  // Assignee Management
  assignees: {
    view: 'view_assignee',
    list: 'list_assignees',
    add: 'add_assignee',
    change: 'change_assignee',
    delete: 'delete_assignee',
    linkUnlink: 'link_unlink_assignees_branches',
    // Availability
    addAvailability: 'add_assigneeavailability',
    changeAvailability: 'change_assigneeavailability',
    viewAvailability: 'view_assigneeavailability',
    deleteAvailability: 'delete_assigneeavailability',
  },

  // Customer Management
  customers: {
    list: 'view_customer',
    view: 'view_customer',
    add: 'add_customer',
    change: 'change_customer',
    delete: 'delete_customer',
  },

  // Email Management
  email: {
    // Mailing Lists
    viewMailingList: 'view_mailinglist',
    addMailingList: 'add_mailinglist',
    changeMailingList: 'change_mailinglist',
    deleteMailingList: 'delete_mailinglist',

    // Email Templates
    viewTemplate: 'view_emailtemplate',
    addTemplate: 'add_emailtemplate',
    changeTemplate: 'change_emailtemplate',
    deleteTemplate: 'delete_emailtemplate',

    // Email Campaigns
    viewCampaign: 'view_campaign',
    addCampaign: 'add_campaign',
    changeCampaign: 'change_campaign',
    sendCampaign: 'send_campaign',
    viewCampaignRecipient: 'view_campaignrecipient',

    // Transactional Emails
    sendTransactional: 'send_transactionalemail',
    viewTransactional: 'view_transactionalemail',
  },

  // WhatsApp Management
  whatsapp: {
    // Templates
    viewTemplate: 'view_whatsapptemplate',
    addTemplate: 'add_whatsapptemplate',
    deleteTemplate: 'delete_whatsapptemplate',

    // Lists
    viewList: 'view_whatsapplist',
    addList: 'add_whatsapplist',
    changeList: 'change_whatsapplist',
    deleteList: 'delete_whatsapplist',
  },

  // WhatsApp Campaigns
  whatsappCampaigns: {
    view: 'view_whatsappcampaign',
    add: 'add_whatsappcampaign',
    change: 'change_whatsappcampaign',
    // Note: send uses `change_whatsappcampaign`
  },

  // Lead Management
  leads: {
    add: 'add_lead',
    change: 'change_lead',
    delete: 'delete_lead',
    export: 'export_leads',
    changeStatus: 'change_lead_status',
    merge: 'merge_leads',

    // Notes
    addNote: 'add_leadnote',
    changeNote: 'change_leadnote',
    deleteNote: 'delete_leadnote',

    // Sources
    addSource: 'add_source',
    listSources: 'list_sources',
    changeSource: 'change_source',
    deleteSource: 'delete_source',

    // Assignment
    assign: 'assign_leads_assignee',

    // Internal scope permissions
    viewOwn: 'view_own_leads', // note: codename is 'view_own_leads' (not double underscore)
    viewOrg: 'view_org_leads',
    viewGroup: 'view_group_leads',
  },

  // Task Management
  tasks: {
    view: 'view_task',
    add: 'add_task',
    change: 'change_task',
    delete: 'delete_task',
    changeStatus: 'change_task_status',

    // Internal scope permissions
    viewOwn: 'view_own_tasks',
    viewOrg: 'view_org_tasks',
    viewGroup: 'view_group_tasks',
  },

  // User Management
  users: {
    view: 'view_user',
    edit: 'change_user',
    list: 'list_user',
    add: 'add_user',
    toggleActive: 'disable_enable_user',
    resetPassword: 'reset_user_password',
  },

  // Permission Management
  permissions: {
    view: 'view_permission',
    editUser: 'edit_user_permissions',
  },

  // Group Management
  groups: {
    view: 'view_group',
    add: 'add_group', // for create_group
    change: 'change_group',
    delete: 'delete_group',
    assignPermissions: 'assign_group_permissions',
    removePermissions: 'remove_group_permissions', // for remove_permissions_from_group
    manageMembers: 'add_remove_group_members', // for remove_user_from_group and add_user_to_group
  },

  // KPI Management
  kpis: {
    viewPipeline: 'view_kpipipeline', // for get_report, list_all_tables, get_model_fields, list_report_pipelines
    addPipeline: 'add_kpipipeline', // for create_report_pipeline, run_report
    changePipeline: 'change_kpipipeline', // for update, execute, add_condition, etc.
    pinUnpinDashboard: 'pin_unpin_to_dashboard', // for add/remove from dashboard
  },

  // list_ad_accounts ===> ads_management.view_tenantmetaadaccount
  // create_ads_campaign ===>  ads_management.add_metacampaign
  // update_ads_campaign ===>  ads_management.change_metacampaign
  // list_ads_campaigns ===>  ads_management.view_metacampaign
  // get_ad_campaign ===>  ads_management.view_metacampaign
  // delete_ad_campaign ===>  ads_management.delete_metacampaign
  // create_ads_adset ===>  ads_management.add_metaadset
  // update_ads_adset ===>  ads_management.change_metaadset
  // list_ads_adsets ===>  ads_management.view_metaadset
  // get_ads_adset ===>  ads_management.view_metaadset
  // delete_ads_adset ===>  ads_management.delete_metaadset
  // search_adset_interests ===>  ads_management.add_metaadset
  // search_adset_geo_locations ===>  ads_management.add_metaadset
  // create_ad ===>  ads_management.add_metaad
  // update_ad ===>  ads_management.change_metaad
  // list_ads ===>  ads_management.view_metaad
  // get_ad ===>  ads_management.view_metaad
  // delete_ad ===>  ads_management.delete_metaad

  // Ads Management
  adsManagement: {
    view_ad_accounts: 'view_tenantmetaadaccount',
    add_ads_campaign: 'add_metacampaign',
    change_ads_campaign: 'change_metacampaign',
    view_ads_campaigns: 'view_metacampaign',
    get_ads_campaign: 'view_metacampaign',
    delete_ads_campaign: 'delete_metacampaign',
    add_ads_adset: 'add_metaadset',
    change_ads_adset: 'change_metaadset',
    view_ads_adsets: 'view_metaadset',
    get_ads_adset: 'view_metaadset',
    delete_ads_adset: 'delete_metaadset',
    add_ad: 'add_metaad',
    change_ad: 'change_metaad',
    view_ads: 'view_metaad',
    get_ad: 'view_metaad',
    delete_ad: 'delete_metaad',
    viewMetaLead:'view_metalead'
  },

  knowledgeBank: {
    create_knowledge_base: 'add_knowledgebase',
    update_knowledge_base: 'change_knowledgebase',
    delete_knowledge_base: 'delete_knowledgebase',
    view_knowledge_base: 'view_knowledgebase',
    list_knowledge_base: 'view_knowledgebase',

    create_offer: 'add_offer',
    update_offer: 'change_offer',
    delete_offer: 'delete_offer',
    view_offer: 'view_offer',
    list_offers: 'view_offer',

    kb_search: 'view_knowledgebase',
  },

  // create_contact ==> messaging.add_contacts
  // list_contacts / get_contact ==> messaging.view_contacts
  // update_contact ==> messaging.change_contacts
  // delete_contact ==> messaging.delete_contacts

  // Contacts Management
  contacts: {
    view: 'view_contacts',
    add: 'add_contacts',
    change: 'change_contacts',
    delete: 'delete_contacts',
  },

  // Content Publishing
  //   create_post ===> content_management.add_facebookpost
  // list_posts ===> content_management.view_facebookpost
  // get_post ===> content_management.view_facebookpost
  // update_post ===> content_management.change_facebookpost
  // publish_post ===> content_management.change_facebookpost
  // delete_post ===> content_management.delete_facebookpost
  // get_post_insights ===> content_management.view_facebookpost
  // list_comments ===> content_management.view_pagecomment
  // post_comment ===> content_management.add_pagecomment
  // reply_to_comment ===> content_management.add_pagecomment
  // hide_comment ===> content_management.change_pagecomment
  // delete_comment ===> content_management.delete_pagecomment

  contentManagement: {
    add_facebookpost: 'add_facebookpost',
    view_facebookpost: 'view_facebookpost',
    change_facebookpost: 'change_facebookpost',
    delete_facebookpost: 'delete_facebookpost',
    view_pagecomment: 'view_pagecomment',
    add_pagecomment: 'add_pagecomment',
    change_pagecomment: 'change_pagecomment',
    delete_pagecomment: 'delete_pagecomment',

    // Instagram
    add_instagrampost: 'add_instagrampost',
    view_instagrampost: 'view_instagrampost',
    change_instagrampost: 'change_instagrampost',
    delete_instagrampost: 'delete_instagrampost',

    view_igpostinsight: 'view_igpostinsight',

    view_igcomment: 'view_igcomment',
    add_igcomment: 'add_igcomment',
    change_igcomment: 'change_igcomment',
    delete_igcomment: 'delete_igcomment',
  },

  // Accounting

  accounting: {
    list_invoices: 'view_invoice',
    view_invoice: 'view_invoice',
    create_invoice: 'add_invoice',
    update_invoice: 'change_invoice',
    delete_invoice: 'delete_invoice',
  },
};
