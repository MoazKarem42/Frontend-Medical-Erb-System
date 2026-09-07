import S3 from 'react-aws-s3/dist/react-aws-s3';

/* eslint-disable no-undef */
export const PASSWORD_RULES = /.{8,}/;
// export const PASSWORD_RULES = /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,}$/;
export const EMAIL_RULES = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// /\S+@\S+\.\S+/
export const GENDER_OPTIONS = [
  { value: 'm', label: 'Male', labelEn: 'Male', labelAr: 'ذكر' },
  { value: 'f', label: 'Female', labelEn: 'Female', labelAr: 'أنثى' },
];

export const WORLD_REGIONS = [
  { value: 'Bahrain', labelEn: 'Bahrain', labelAr: 'البحرين' },
  { value: 'Egypt', labelEn: 'Egypt', labelAr: 'مصر' },
  { value: 'Iran', labelEn: 'Iran', labelAr: 'إيران' },
  { value: 'Iraq', labelEn: 'Iraq', labelAr: 'العراق' },
  { value: 'Jordan', labelEn: 'Jordan', labelAr: 'الأردن' },
  { value: 'Kuwait', labelEn: 'Kuwait', labelAr: 'الكويت' },
  { value: 'Lebanon', labelEn: 'Lebanon', labelAr: 'لبنان' },
  { value: 'Libya', labelEn: 'Libya', labelAr: 'ليبيا' },
  { value: 'Mauritania', labelEn: 'Mauritania', labelAr: 'موريتانيا' },
  { value: 'Oman', labelEn: 'Oman', labelAr: 'عمان' },
  { value: 'Palestine', labelEn: 'Palestine', labelAr: 'فلسطين' },
  { value: 'Qatar', labelEn: 'Qatar', labelAr: 'قطر' },
  { value: 'Saudi Arabia', labelEn: 'Saudi Arabia', labelAr: 'المملكة العربية السعودية' },
  { value: 'Sudan', labelEn: 'Sudan', labelAr: 'السودان' },
  { value: 'Syria', labelEn: 'Syria', labelAr: 'سوريا' },
  { value: 'Tunisia', labelEn: 'Tunisia', labelAr: 'تونس' },
  {
    value: 'United Arab Emirates',
    labelEn: 'United Arab Emirates',
    labelAr: 'الإمارات العربية المتحدة',
  },
  { value: 'Yemen', labelEn: 'Yemen', labelAr: 'اليمن' },
];

export const PRIVACY_OPTIONS = [
  { value: 'public', labelEn: 'Public', labelAr: 'عام' },
  { value: 'private', labelEn: 'Private', labelAr: 'خاص' },
];

export const S3_BUCKET_CONFIG = {
  bucketName: import.meta.env.VITE_AWS_S3_BUCKET,
  region: import.meta.env.VITE_AWS_S3_REGION,
  accessKeyId: import.meta.env.VITE_AWS_S3_ACCESS_KEY_ID,
  secretAccessKey: import.meta.env.VITE_AWS_S3_SECRET_ACCESS_KEY,
  dirName: 'ADMIN',
  // s3Url: 'https://me-central-1.console.aws.amazon.com/s3/buckets/gamer-majlis-storage?region=me-central-1'
};
export const ReactS3Client = new S3(S3_BUCKET_CONFIG);

export const GAME_TYPES = {
  KNOCK_OUT: 'KnockOut',
  BATTLE_ROYALE: 'BattleRoyale',
};

export function formatOptions(lang = 'en', arr) {
  if (!arr) return [];
  return arr.map((item) => ({
    value: item.value,
    label: lang === 'en' ? item.labelEn : item.labelAr,
  }));
}

export const COUNTRIES = [
  { value: 'Afghanistan', label: 'Afghanistan' },
  { value: 'Albania', label: 'Albania' },
  { value: 'Algeria', label: 'Algeria' },
  { value: 'Andorra', label: 'Andorra' },
  { value: 'Angola', label: 'Angola' },
  { value: 'Antigua and Barbuda', label: 'Antigua and Barbuda' },
  { value: 'Argentina', label: 'Argentina' },
  { value: 'Armenia', label: 'Armenia' },
  { value: 'Australia', label: 'Australia' },
  { value: 'Austria', label: 'Austria' },
  { value: 'Azerbaijan', label: 'Azerbaijan' },
  { value: 'Bahamas', label: 'Bahamas' },
  { value: 'Bahrain', label: 'Bahrain' },
  { value: 'Bangladesh', label: 'Bangladesh' },
  { value: 'Barbados', label: 'Barbados' },
  { value: 'Belarus', label: 'Belarus' },
  { value: 'Belgium', label: 'Belgium' },
  { value: 'Belize', label: 'Belize' },
  { value: 'Benin', label: 'Benin' },
  { value: 'Bhutan', label: 'Bhutan' },
  { value: 'Bolivia', label: 'Bolivia' },
  { value: 'Bosnia and Herzegovina', label: 'Bosnia and Herzegovina' },
  { value: 'Botswana', label: 'Botswana' },
  { value: 'Brazil', label: 'Brazil' },
  { value: 'Brunei', label: 'Brunei' },
  { value: 'Bulgaria', label: 'Bulgaria' },
  { value: 'Burkina Faso', label: 'Burkina Faso' },
  { value: 'Burundi', label: 'Burundi' },
  { value: 'Cabo Verde', label: 'Cabo Verde' },
  { value: 'Cambodia', label: 'Cambodia' },
  { value: 'Cameroon', label: 'Cameroon' },
  { value: 'Canada', label: 'Canada' },
  { value: 'Central African Republic', label: 'Central African Republic' },
  { value: 'Chad', label: 'Chad' },
  { value: 'Chile', label: 'Chile' },
  { value: 'China', label: 'China' },
  { value: 'Colombia', label: 'Colombia' },
  { value: 'Comoros', label: 'Comoros' },
  { value: 'Congo (Congo-Brazzaville)', label: 'Congo (Congo-Brazzaville)' },
  { value: 'Costa Rica', label: 'Costa Rica' },
  { value: 'Croatia', label: 'Croatia' },
  { value: 'Cuba', label: 'Cuba' },
  { value: 'Cyprus', label: 'Cyprus' },
  { value: 'Czechia (Czech Republic)', label: 'Czechia (Czech Republic)' },
  { value: 'Democratic Republic of the Congo', label: 'Democratic Republic of the Congo' },
  { value: 'Denmark', label: 'Denmark' },
  { value: 'Djibouti', label: 'Djibouti' },
  { value: 'Dominica', label: 'Dominica' },
  { value: 'Dominican Republic', label: 'Dominican Republic' },
  { value: 'Ecuador', label: 'Ecuador' },
  { value: 'Egypt', label: 'Egypt' },
  { value: 'El Salvador', label: 'El Salvador' },
  { value: 'Equatorial Guinea', label: 'Equatorial Guinea' },
  { value: 'Eritrea', label: 'Eritrea' },
  { value: 'Estonia', label: 'Estonia' },
  { value: 'Eswatini (fmr. "Swaziland")', label: 'Eswatini (fmr. "Swaziland")' },
  { value: 'Ethiopia', label: 'Ethiopia' },
  { value: 'Fiji', label: 'Fiji' },
  { value: 'Finland', label: 'Finland' },
  { value: 'France', label: 'France' },
  { value: 'Gabon', label: 'Gabon' },
  { value: 'Gambia', label: 'Gambia' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Germany', label: 'Germany' },
  { value: 'Ghana', label: 'Ghana' },
  { value: 'Greece', label: 'Greece' },
  { value: 'Grenada', label: 'Grenada' },
  { value: 'Guatemala', label: 'Guatemala' },
  { value: 'Guinea', label: 'Guinea' },
  { value: 'Guinea-Bissau', label: 'Guinea-Bissau' },
  { value: 'Guyana', label: 'Guyana' },
  { value: 'Haiti', label: 'Haiti' },
  { value: 'Holy See', label: 'Holy See' },
  { value: 'Honduras', label: 'Honduras' },
  { value: 'Hungary', label: 'Hungary' },
  { value: 'Iceland', label: 'Iceland' },
  { value: 'India', label: 'India' },
  { value: 'Indonesia', label: 'Indonesia' },
  { value: 'Iran', label: 'Iran' },
  { value: 'Iraq', label: 'Iraq' },
  { value: 'Ireland', label: 'Ireland' },
  { value: 'Israel', label: 'Israel' },
  { value: 'Italy', label: 'Italy' },
  { value: 'Jamaica', label: 'Jamaica' },
  { value: 'Japan', label: 'Japan' },
  { value: 'Jordan', label: 'Jordan' },
  { value: 'Kazakhstan', label: 'Kazakhstan' },
  { value: 'Kenya', label: 'Kenya' },
  { value: 'Kiribati', label: 'Kiribati' },
  { value: 'Kuwait', label: 'Kuwait' },
  { value: 'Kyrgyzstan', label: 'Kyrgyzstan' },
  { value: 'Laos', label: 'Laos' },
  { value: 'Latvia', label: 'Latvia' },
  { value: 'Lebanon', label: 'Lebanon' },
  { value: 'Lesotho', label: 'Lesotho' },
  { value: 'Liberia', label: 'Liberia' },
  { value: 'Libya', label: 'Libya' },
  { value: 'Liechtenstein', label: 'Liechtenstein' },
  { value: 'Lithuania', label: 'Lithuania' },
  { value: 'Luxembourg', label: 'Luxembourg' },
  { value: 'Madagascar', label: 'Madagascar' },
  { value: 'Malawi', label: 'Malawi' },
  { value: 'Malaysia', label: 'Malaysia' },
  { value: 'Maldives', label: 'Maldives' },
  { value: 'Mali', label: 'Mali' },
  { value: 'Malta', label: 'Malta' },
  { value: 'Marshall Islands', label: 'Marshall Islands' },
  { value: 'Mauritania', label: 'Mauritania' },
  { value: 'Mauritius', label: 'Mauritius' },
  { value: 'Mexico', label: 'Mexico' },
  { value: 'Micronesia', label: 'Micronesia' },
  { value: 'Moldova', label: 'Moldova' },
  { value: 'Monaco', label: 'Monaco' },
  { value: 'Mongolia', label: 'Mongolia' },
  { value: 'Montenegro', label: 'Montenegro' },
  { value: 'Morocco', label: 'Morocco' },
  { value: 'Mozambique', label: 'Mozambique' },
  { value: 'Myanmar (formerly Burma)', label: 'Myanmar (formerly Burma)' },
  { value: 'Namibia', label: 'Namibia' },
  { value: 'Nauru', label: 'Nauru' },
  { value: 'Nepal', label: 'Nepal' },
  { value: 'Netherlands', label: 'Netherlands' },
  { value: 'New Zealand', label: 'New Zealand' },
  { value: 'Nicaragua', label: 'Nicaragua' },
  { value: 'Niger', label: 'Niger' },
  { value: 'Nigeria', label: 'Nigeria' },
  { value: 'North Korea', label: 'North Korea' },
  { value: 'North Macedonia', label: 'North Macedonia' },
  { value: 'Norway', label: 'Norway' },
  { value: 'Oman', label: 'Oman' },
  { value: 'Pakistan', label: 'Pakistan' },
  { value: 'Palau', label: 'Palau' },
  { value: 'Palestine State', label: 'Palestine State' },
  { value: 'Panama', label: 'Panama' },
  { value: 'Papua New Guinea', label: 'Papua New Guinea' },
  { value: 'Paraguay', label: 'Paraguay' },
  { value: 'Peru', label: 'Peru' },
  { value: 'Philippines', label: 'Philippines' },
  { value: 'Poland', label: 'Poland' },
  { value: 'Portugal', label: 'Portugal' },
  { value: 'Qatar', label: 'Qatar' },
  { value: 'Romania', label: 'Romania' },
  { value: 'Russia', label: 'Russia' },
  { value: 'Rwanda', label: 'Rwanda' },
  { value: 'Saint Kitts and Nevis', label: 'Saint Kitts and Nevis' },
  { value: 'Saint Lucia', label: 'Saint Lucia' },
  { value: 'Saint Vincent and the Grenadines', label: 'Saint Vincent and the Grenadines' },
  { value: 'Samoa', label: 'Samoa' },
  { value: 'San Marino', label: 'San Marino' },
  { value: 'Sao Tome and Principe', label: 'Sao Tome and Principe' },
  { value: 'Saudi Arabia', label: 'Saudi Arabia' },
  { value: 'Senegal', label: 'Senegal' },
  { value: 'Serbia', label: 'Serbia' },
  { value: 'Seychelles', label: 'Seychelles' },
  { value: 'Sierra Leone', label: 'Sierra Leone' },
  { value: 'Singapore', label: 'Singapore' },
  { value: 'Slovakia', label: 'Slovakia' },
  { value: 'Slovenia', label: 'Slovenia' },
  { value: 'Solomon Islands', label: 'Solomon Islands' },
  { value: 'Somalia', label: 'Somalia' },
  { value: 'South Africa', label: 'South Africa' },
  { value: 'South Korea', label: 'South Korea' },
  { value: 'South Sudan', label: 'South Sudan' },
  { value: 'Spain', label: 'Spain' },
  { value: 'Sri Lanka', label: 'Sri Lanka' },
  { value: 'Sudan', label: 'Sudan' },
  { value: 'Suriname', label: 'Suriname' },
  { value: 'Sweden', label: 'Sweden' },
  { value: 'Switzerland', label: 'Switzerland' },
  { value: 'Syria', label: 'Syria' },
  { value: 'Tajikistan', label: 'Tajikistan' },
  { value: 'Tanzania', label: 'Tanzania' },
  { value: 'Thailand', label: 'Thailand' },
  { value: 'Timor-Leste', label: 'Timor-Leste' },
  { value: 'Togo', label: 'Togo' },
  { value: 'Tonga', label: 'Tonga' },
  { value: 'Trinidad and Tobago', label: 'Trinidad and Tobago' },
  { value: 'Tunisia', label: 'Tunisia' },
  { value: 'Turkey', label: 'Turkey' },
  { value: 'Turkmenistan', label: 'Turkmenistan' },
  { value: 'Tuvalu', label: 'Tuvalu' },
  { value: 'Uganda', label: 'Uganda' },
  { value: 'Ukraine', label: 'Ukraine' },
  { value: 'United Arab Emirates', label: 'United Arab Emirates' },
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'United States of America', label: 'United States of America' },
  { value: 'Uruguay', label: 'Uruguay' },
  { value: 'Uzbekistan', label: 'Uzbekistan' },
  { value: 'Vanuatu', label: 'Vanuatu' },
  { value: 'Venezuela', label: 'Venezuela' },
  { value: 'Vietnam', label: 'Vietnam' },
  { value: 'Yemen', label: 'Yemen' },
  { value: 'Zambia', label: 'Zambia' },
  { value: 'Zimbabwe', label: 'Zimbabwe' },
];

// can be open, won, lost , dnd , new, contacted, qualified, followup, appointment, not_interested, cancelled   // DND DON'T DISTRUB
export const LEADS_STATUSES_OPTIONS = [
  { value: 'new', label: 'New' },
  // { value: 'open', label: 'Open' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
  { value: 'dnd', label: "Don't Disturb" },
  // { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'followup', label: 'Follow Up' },
  { value: 'appointment', label: 'Appointment' },
  { value: 'not_interested', label: 'Not Interested' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const LEADS_PRIORITIES_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
];

export const getAppointmentStatus = (t) => [
  { value: 'cancelled', label: t('appointments.status.cancelled') },
  { value: 'completed', label: t('appointments.status.completed') },
  { value: 'rescheduled', label: t('appointments.status.rescheduled') },
  { value: 'scheduled', label: t('appointments.status.scheduled') },
  { value: 'no_show', label: t('appointments.status.no_show') },
  { value: 'confirmed', label: t('appointments.status.confirmed') },
  { value: 'planned', label: t('appointments.status.planned') },
  { value: 'arrived', label: t('appointments.status.arrived') },
  { value: 'phone_not_answering', label: t('appointments.status.phone_not_answering') },
];

export const HOW_DID_YOU_KNOW_ABOUT = [
  { value: 'google', label: 'Google' },
  { value: 'friend', label: 'Friend' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'twitter', label: 'Twitter' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'advertisement', label: 'Advertisement' },
  { value: 'other', label: 'Other' },
];

export const Appointment_MODE = [
  { value: 'in_person', label: 'In Person' },
  { value: 'virtual', label: 'Virtual' },
  { value: 'phone', label: 'Phone' },
];

export const getVisitTypeOptions = (t) => [
  { value: 'initial_consultation', label: t('appointments.visit_type.initial_consultation') },
  { value: 'follow_up', label: t('appointments.visit_type.follow_up') },
  { value: 'revisit', label: t('appointments.visit_type.revisit') },
  { value: 'waiting', label: t('appointments.visit_type.waiting') },
];

export const DURATION_OPTIONS = [
  { value: 15, label: 15 },
  { value: 30, label: 30 },
  { value: 45, label: 45 },
  { value: 60, label: 60 },
  { value: 90, label: 90 },
  { value: 120, label: 120 },
];

export const getTodoListPriority = (t) => [
  { value: 'low', label: t('todo_list.priority.low') },
  { value: 'medium', label: t('todo_list.priority.medium') },
  { value: 'high', label: t('todo_list.priority.high') },
];

export const getTodoListStatus = (t) => [
  { value: 'pending', label: t('todo_list.status.pending') },
  { value: 'done', label: t('todo_list.status.done') },
  { value: 'delayed', label: t('todo_list.status.delayed') },
  { value: 'canceled', label: t('todo_list.status.cancelled') },
  { value: 'in_progress', label: t('todo_list.status.in_progress') },
];

export const getCampaignStatus = (t) => [
  { value: 'draft', label: t('email_campaign.status.draft') },
  { value: 'scheduled', label: t('email_campaign.status.scheduled') },
  { value: 'launched', label: t('email_campaign.status.launched') },
  { value: 'canceled', label: t('email_campaign.status.canceled') },
  { value: 'sending', label: t('email_campaign.status.sending') },
];

export const CAMPAIGNS_ADS_MANAGEMENTS_STATUS_OPTIONS = [
  { value: 'ACTIVE', label: 'ACTIVE' },
  { value: 'PAUSED', label: 'PAUSED' },
];

export const OPERATORS_OPTIONS = [
  { value: 'equals', label: 'Equals' },
  { value: 'contains', label: 'Contains' },
  { value: 'greater_than', label: 'Greater Than' },
  { value: 'less_than', label: 'Less Than' },
  { value: 'in', label: 'In' },
];

export const FUNCTIONS_OPTIONS = [
  { value: 'sum', label: 'Sum' },
  { value: 'count', label: 'Count' },
  { value: 'avg', label: 'Average' },
  { value: 'min', label: 'Minimum' },
  { value: 'max', label: 'Maximum' },
];

// top 20 languages
export const LANGUAGES_OPTIONS = [
  { value: 'English', label: 'English' },
  { value: 'Arabic', label: 'Arabic' },
  { value: 'Spanish', label: 'Spanish' },
  { value: 'French', label: 'French' },
  { value: 'German', label: 'German' },
  { value: 'Italian', label: 'Italian' },
  { value: 'Portuguese', label: 'Portuguese' },
  { value: 'Russian', label: 'Russian' },
  { value: 'Chinese', label: 'Chinese' },
  { value: 'Korean', label: 'Korean' },
  { value: 'Japanese', label: 'Japanese' },
  { value: 'Dutch', label: 'Dutch' },
  { value: 'Polish', label: 'Polish' },
  { value: 'Turkish', label: 'Turkish' },
  { value: 'Greek', label: 'Greek' },
  { value: 'Hebrew', label: 'Hebrew' },
  { value: 'Indonesian', label: 'Indonesian' },
  { value: 'Thai', label: 'Thai' },
  { value: 'Vietnamese', label: 'Vietnamese' },
];

export const WEEKDAYS_OPTIONS = [
  { label: 'Mon', value: 'monday' },
  { label: 'Tues', value: 'tuesday' },
  { label: 'Wed', value: 'wednesday' },
  { label: 'Thur', value: 'thursday' },
  { label: 'Fri', value: 'friday' },
  { label: 'Sat', value: 'saturday' },
  { label: 'Sun', value: 'sunday' },
];

// draft,scheduled,completed,failed,sending
export const getWhatsappStatusOptions = (t) => [
  { value: 'draft', label: t('whatsapp_campaign.status.draft') },
  { value: 'scheduled', label: t('whatsapp_campaign.status.scheduled') },
  { value: 'completed', label: t('whatsapp_campaign.status.completed') },
  { value: 'failed', label: t('whatsapp_campaign.status.failed') },
  { value: 'sending', label: t('whatsapp_campaign.status.sending') },
];

/** Send / delivery status for `list_whatsapp_campaign_tracking` recipients */
export const WHATSAPP_MESSAGE_TRACKING_STATUS_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'sent', label: 'Sent' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'read', label: 'Read' },
  { value: 'failed', label: 'Failed' },
];

export const getAssigneeSortValues = (t) => [
  { value: '', label: t('assignees.sort.none') },
  { value: 'id', label: t('assignees.sort.id') },
  { value: 'name', label: t('assignees.sort.name') },
  { value: 'created_at', label: t('assignees.sort.created_at') },
];

export const USER_SORT_VALUES = [
  { value: '', label: 'None' },
  { value: 'id', label: 'ID' },
  { value: 'username', label: 'Username' },
  { value: 'email', label: 'Email' },
  { value: 'full_name', label: 'Full Name' },
  { value: 'is_active', label: 'Active Status' },
  { value: 'date_joined', label: 'Date Joined' },
];
export const CURRENCY = [
  { value: 'AED', label: 'AED' },
  { value: 'USD', label: 'USD' },
];
export const OFFER_STATUS = [
  { value: 'active', label: 'active' },
  { value: 'draft', label: 'Draft' },
  { value: 'expired', label: 'Expired' },
  { value: 'disabled', label: 'Disabled' },
];

export const TIMEZONE_OPTIONS = [
  { value: 'Africa/Cairo', label: '(UTC+02) Cairo' },
  { value: 'Asia/Dubai', label: '(UTC+04) Dubai' },
  { value: 'Asia/Riyadh', label: '(UTC+03) Riyadh' },
  { value: 'Asia/Kuwait', label: '(UTC+03) Kuwait' },
  { value: 'Asia/Bahrain', label: '(UTC+03) Bahrain' },
  { value: 'Asia/Qatar', label: '(UTC+03) Qatar' },
  { value: 'Asia/Muscat', label: '(UTC+04) Muscat' },
  { value: 'Asia/Amman', label: '(UTC+03) Amman' },
  { value: 'Asia/Beirut', label: '(UTC+03) Beirut' },
  { value: 'Asia/Baghdad', label: '(UTC+03) Baghdad' },
  { value: 'Europe/London', label: '(UTC+00) London' },
  { value: 'Europe/Paris', label: '(UTC+01) Paris' },
  { value: 'Europe/Berlin', label: '(UTC+01) Berlin' },
  { value: 'America/New_York', label: '(UTC-05) New York' },
  { value: 'America/Los_Angeles', label: '(UTC-08) Los Angeles' },
  { value: 'America/Chicago', label: '(UTC-06) Chicago' },
  { value: 'Asia/Tokyo', label: '(UTC+09) Tokyo' },
  { value: 'Asia/Shanghai', label: '(UTC+08) Shanghai' },
  { value: 'Asia/Kolkata', label: '(UTC+05:30) Mumbai' },
  { value: 'Australia/Sydney', label: '(UTC+10) Sydney' },
  { value: 'UTC', label: '(UTC+00) UTC' },
];

export const CATEGORIES_OPTIONS = [
  { label: 'WhatsApp Campaigns', value: 'WhatsApp Campaigns' },
  { label: 'Lead Management', value: 'Lead Management' },
  { label: 'Assignee Management', value: 'Assignee Management' },
  { label: 'User Management', value: 'User Management' },
  { label: 'Email Management', value: 'Email Management' },
  { label: 'WhatsApp Management', value: 'WhatsApp Management' },
  { label: 'Auth', value: 'Auth' },
  { label: 'Permission Management', value: 'Permission Management' },
  { label: 'Appointment Management', value: 'Appointment Management' },
  { label: 'Campaign Management', value: 'Campaign Management' },
  { label: 'Account Settings', value: 'Account Settings' },
  { label: 'Offers', value: 'Offers' },
  { label: 'Knowledge Base', value: 'Knowledge Base' },
  { label: 'WhatsApp Utility', value: 'WhatsApp Utility' },
  { label: 'AI Call Center', value: 'AI Call Center' },
  { label: 'Conversation Management', value: 'Conversation Management' },
  { label: 'Branch Management', value: 'Branch Management' },
  { label: 'Task Management', value: 'Task Management' },
  { label: 'Department Management', value: 'Department Management' },
  { label: 'Group Management', value: 'Group Management' },
  { label: 'Transactional Email Management', value: 'Transactional Email Management' },
  { label: 'Customer Management', value: 'Customer Management' },
  { label: 'Communication', value: 'Communication' },
  { label: 'Contact Services', value: 'Contact Services' },
];
