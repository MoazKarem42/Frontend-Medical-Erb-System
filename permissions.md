Report of APIs and their permissions (decorator permissions and internal permission checks)
Appointment Management

1) list_visit_types
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("appointments_management.view_appointment")
    - Internal permission checks:
      - None
    - Explanation: Only authenticated users with the 'appointments_management.view_appointment' permission (via the decorator) can call this endpoint; there are no further runtime permission checks.


2) schedule_appointment
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("appointments_management.add_appointment")
    - Internal permission checks:
      - None
    - Explanation: Only authenticated users with the 'appointments_management.add_appointment' permission can schedule an appointment; no extra per-request permission logic is applied.
    - Logging category: Appointment Management

3) update_appointment
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("appointments_management.change_appointment")
    - Internal permission checks:
      - If appointment times are changed (reschedule), requires ("appointments_management.reschedule_appointments"); otherwise returns 403.
    - Explanation: Users need the 'change_appointment' decorator permission to update generally, and if they change start/end times an additional 'appointments_management.reschedule_appointments' permission is required to perform a reschedule.
    - Logging category: Appointment Management

4) list_appointments
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - appointments_management.view_own_appointments, appointments_management.view_org_appointments, appointments_management.view_group_appointments  ====> applied when viewing appointments to identify which scope access the user can have
    - Explanation: restricted by the scope computed by build_appointment_scope_q (which can deny access or limit which appointments are listed).

5) get_schedule_view
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - appointments_management.view_own_appointments, appointments_management.view_org_appointments, appointments_management.view_group_appointments  ====> applied when viewing appointments to identify which scope access the user can have
    - Explanation: limited to the user's scoped appointments as determined by build_appointment_scope_q, which can deny access.

6) cancel_appointment
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("appointments_management.delete_appointment")
    - Internal permission checks:
      - None
    - Explanation: Only authenticated users with 'appointments_management.delete_appointment' can cancel appointments; no further runtime permission checks are present.
    - Logging category: Appointment Management

7) view_appointment
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - appointments_management.view_own_appointments, appointments_management.view_org_appointments, appointments_management.view_group_appointments  ====> applied when viewing appointments to identify which scope access the user can have
    - Explanation: must have one o the internal appointment checks to access appointments

8) export_appointments_csv
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("appointments_management.export_appointments")
    - Internal permission checks:
      - None (scope/applied filtering happens inside fetch_appointment_chunk if implemented there, but not in this view)
    - Explanation: Only authenticated users with 'appointments_management.export_appointments' can request CSV export; any further scoping depends on the fetch_appointment_chunk implementation, not this view.
    - Logging category: Appointment Management






Activities Management

1) list_logs
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_logs")
    - Internal permission checks:
      - ("core.filter_logs_by_category") when a category filter is provided
    - Explanation: Listing requires "view_logs" extra runtime permission only for category filtering.
    - Logging category: None





Branch Management


1) add_branch_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.add_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "add_branch" no runtime permission checks.
    - Logging category: Branch Management

2) update_branch_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "change_branch" no runtime permission checks.
    - Logging category: Branch Management

3) list_branch_types
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "view_branch" no runtime permission checks.
    - Logging category: None

4) delete_branch_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "delete_branch" no runtime permission checks.
    - Logging category: Branch Management

5) add_branch
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.add_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "add_branch" no runtime permission checks.
    - Logging category: Branch Management

6) update_branch
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "change_branch" no runtime permission checks.
    - Logging category: Branch Management

7) list_branches
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "view_branch" no runtime permission checks.
    - Logging category: None

8) delete_branch
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_branch")
    - Internal permission checks:
      - None
    - Explanation: Requires "delete_branch" no runtime permission checks.
    - Logging category: Branch Management


9) view_branch
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_branch")
    - Internal permission checks:
      - None (validates presence of branch_id and existence)
    - Explanation: Requires "view_branch" runtime input/existence checks only.
    - Logging category: None




Department Management



1) add_department
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.add_department")
    - Internal permission checks:
      - Business rule: branch.has_departments must be True for the selected branch
    - Explanation: Requires "add_department" and enforces branch-level business rule at runtime.
    - Logging category: Department Management

2) update_department
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_department")
    - Internal permission checks:
      - If branch is being changed, checks branch.has_departments must be True
    - Explanation: Requires "change_department" and enforces branch-level business rule when updating branch.
    - Logging category: Department Management

3) list_departments
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_department")
    - Internal permission checks:
      - None
    - Explanation: Requires "view_department" no runtime permission checks.
    - Logging category: None

4) delete_department
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_department")
    - Internal permission checks:
      - None
    - Explanation: Requires "delete_department" no runtime permission checks.
    - Logging category: Department Management









Assignee Management


1) add_assignee_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.add_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "add_assignee" no runtime permission checks.
    - Logging category: Assignee Management

2) update_assignee_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "change_assignee" no runtime permission checks.
    - Logging category: Assignee Management

3) list_assignee_types
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.list_assignees")
    - Internal permission checks:
      - None
    - Explanation: Requires "list_assignee" no runtime permission checks.
    - Logging category: None

4) delete_assignee_type
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "delete_assignee" no runtime permission checks.
    - Logging category: Assignee Management

5) add_assignee
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.add_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "add_assignee" no runtime permission checks.
    - Logging category: Assignee Management

6) update_assignee
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "change_assignee" no runtime permission checks.
    - Logging category: Assignee Management

7) list_assignees
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.list_assignees")
    - Internal permission checks:
      - None
    - Explanation: Requires "core_assignee.list_assignees" (note different app label); no runtime permission checks.
    - Logging category: None

8) delete_assignee
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_assignee")
    - Internal permission checks:
      - None
    - Explanation: Requires "delete_assignee" no runtime permission checks.
    - Logging category: Assignee Management

9) unlink_assignee_from_branches
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.link_unlink_assignees_branches")
    - Internal permission checks:
      - None (validates presence of assignee_id and branch_ids but no extra permission checks)
    - Explanation: Requires "link_unlink_assignees_branches" runtime input validation only.
    - Logging category: Assignee Management

10) view_assignee
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.view_assignee")
    - Internal permission checks:
      - None (validates presence of assignee_id and existence)
    - Explanation: Requires "view_assignee" runtime input/existence checks only.
    - Logging category: None


11) link_assignee_to_branches
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.link_unlink_assignees_branches")
    - Internal permission checks:
      - None (validates assignee and branches existence but no extra permission checks)
    - Explanation: Requires "link_unlink_assignees_branches" runtime validation of assignee/branches only.
    - Logging category: Assignee Management
12) add_assignee_availability
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core. add_assigneeavailability")
    - Internal permission checks:
      - None
    - Explanation: Requires "add assignee availibilty" no runtime permission checks.
    - Logging category: Assignee Management

13) update_assignee_availability
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.change_assigneeavailability ")
    - Internal permission checks:
      - None
    - Explanation: Requires " core.change_assigneeavailability " no runtime permission checks.
    - Logging category: Assignee Management

14) list_assignee_availabilities
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core. view_assigneeavailability ")
    - Internal permission checks:
      - None
    - Explanation: Requires "core_ view_assigneeavailability " no runtime permission checks.
    - Logging category: None

15) delete_assignee_availability
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("core.delete_assigneeavailability”)
    - Internal permission checks:
      - None
    - Explanation: Requires " delete_assigneeavailability " no runtime permission checks.
    - Logging category: Assignee Management







Customer Management

1) add_customer
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("customer_management.add_customer")
    - Internal permission checks:
      - None (validates request payload via serializer; no additional permission checks)
    - Explanation: Requires "add_customer" permission runtime validation is serializer-based.
    - Logging category: Customer Management

2) update_customer
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("customer_management.change_customer")
    - Internal permission checks:
      - Existence check for the customer by id; serializer validation for fields (partial update)
    - Explanation: Requires "change_customer" permission only runtime checks are existence and serializer validation.
    - Logging category: Customer Management

3) list_customers
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("customer_management.view_customer")
    - Internal permission checks:
      - None (applies search filters and pagination; no additional permission checks)
    - Explanation: Requires "view_customer" permission runtime behavior is filtering/pagination only.
    - Logging category: None

4) view_customer
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("customer_management.view_customer")
    - Internal permission checks:
      - Existence check for the customer by id
    - Explanation: Requires "view_customer" permission runtime check only ensures the customer exists.
    - Logging category: None

5) delete_customer
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("customer_management.delete_customer")
    - Internal permission checks:
      - Existence check for the customer by id
    - Explanation: Requires "delete_customer" permission runtime check ensures the target exists before deletion.
    - Logging category: Customer Management









Email Management


1) create_mailing_list
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.add_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Requires "add_mailinglist" permission via decorator; runtime validation only (serializer + Mailgun).
    - Logging category: Email Management

2) list_mailing_lists
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Read-only list with optional Mailgun refresh; no extra permission checks inside.
    - Logging category: None

3) get_mailing_list
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Retrieves one list and enriches member count from Mailgun; decorator enforces "view_mailinglist" .
    - Logging category: None

4) deactivate_mailing_list
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.delete_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Deletes list from Mailgun and marks inactive locally; requires "delete_mailinglist" .
    - Logging category: Email Management

5) add_members_to_mailing_list
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.change_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Adds lead emails to Mailgun list; permission enforced by decorator "change_mailinglist".
    - Logging category: Email Management


6) list_mailing_list_recipients
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Fetches members live from Mailgun and paginates locally; decorator enforces view.
    - Logging category: None

7) delete_mailing_list_member
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.change_mailinglist")
    - Internal permission checks:
      - None
    - Explanation: Removes a member from Mailgun list; requires "change_mailinglist" .
    - Logging category: Email Management

8) create_template
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.add_emailtemplate")
    - Internal permission checks:
      - None
    - Explanation: Uploads template assets and creates template; "add_emailtemplate" required.
    - Logging category: Email Management

9) list_templates
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_emailtemplate")
    - Internal permission checks:
      - None
    - Explanation: Paginated template listing; "view_emailtemplate" enforced by decorator.
    - Logging category: None

10) get_template
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_emailtemplate")
    - Internal permission checks:
      - None
    - Explanation: Returns one template; permission via decorator.
    - Logging category: None

11) update_template
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.change_emailtemplate")
    - Internal permission checks:
      - None
    - Explanation: Updates template and replaces S3 gallery if provided; requires "change_emailtemplate" .
    - Logging category: Email Management

12) delete_template
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.delete_emailtemplate")
    - Internal permission checks:
      - None
    - Explanation: Deletes template and its S3 images; decorator requires "delete_emailtemplate" .
    - Logging category: Email Management











Email Campaigns Management


1) create_campaign
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.add_campaign")
    - Internal permission checks:
      - None
    - Explanation: Creates campaign and auto-populates recipients from mailing list; "add_campaign" required.
    - Logging category: Campaign Management

2) update_campaign
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.change_campaign")
    - Internal permission checks:
      - None
    - Explanation: Updates fields and re-syncs recipients if mailing_list changed; "change_campaign" required.
    - Logging category: Campaign Management

3) list_campaigns
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_campaign")
    - Internal permission checks:
      - None
    - Explanation: Paginated campaign listing; "view_campaign" enforced by decorator.
    - Logging category: None

4) get_campaign
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_campaign")
    - Internal permission checks:
      - None
    - Explanation: Returns campaign details and member_count from Mailgun; permission via decorator.
    - Logging category: None

5) campaign_send
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.send_campaign")
    - Internal permission checks:
      - None
    - Explanation: Sends campaign via Mailgun using linked template; requires "send_campaign" .
    - Logging category: Campaign Management

6) list_campaign_recipients
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_campaignrecipient")
    - Internal permission checks:
      - None
    - Explanation: Lists CampaignRecipient objects paginated "view_campaignrecipient" enforced.
    - Logging category: None






Transactional Email Management


1) transactional_send
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.send_transactionalemail")
    - Internal permission checks:
      - None
    - Explanation: Sends a transactional email using a template and records TransactionalEmail; requires "send_transactionalemail".
    - Logging category: Transactional Email Management

2) list_transactional_emails
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("email_service.view_transactionalemail")
    - Internal permission checks:
      - None
    - Explanation: Paginated list of transactional emails (optional status filter) "view_transactionalemail" required.
    - Logging category: None





WhatsApp Management

create_whatsapp_template
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.add_whatsapptemplate")
Internal permission checks:
None
Explanation: Creates template in Meta API and syncs locally; requires "add_whatsapptemplate" permission via decorator.
Logging category: None (only Meta API interaction logged in console)
delete_whatsapp_template
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.delete_whatsapptemplate")
Internal permission checks:
Campaign usage check (prevents deletion if template is linked to campaigns)
Explanation: Deletes template from Meta and removes locally; requires "delete_whatsapptemplate". Runtime check prevents deletion if template is in use.
Logging category: None

get_whatsapp_template
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsapptemplate")
Internal permission checks:
None
Explanation: Retrieves one template by ID; decorator enforces "view_whatsapptemplate".
Logging category: None
list_whatsapp_templates
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsapptemplate")
Internal permission checks:
None
Explanation: Syncs templates from Meta API and returns paginated list; decorator enforces "view_whatsapptemplate". Auto-reassigns campaigns to fallback template when orphaned templates are deleted.
Logging category: None

create_whatsapp_list
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.add_whatsapplist")
Internal permission checks:
None
Explanation: Creates WhatsApp list and optionally imports members from CSV or JSON; requires "add_whatsapplist". Phone numbers are normalized during import.
Logging category: WhatsApp Management



update_whatsapp_list
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.change_whatsapplist")
Internal permission checks:
None
Explanation: Updates list fields and optionally adds new members; permission enforced by decorator "change_whatsapplist".
Logging category: WhatsApp Management

list_whatsapp_lists
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsapplist")
Internal permission checks:
None
Explanation: Paginated listing of WhatsApp lists; decorator enforces "view_whatsapplist".
Logging category: None








list_whatsapp_list_members
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsapplist")
Internal permission checks:
None
Explanation: Returns paginated members of a specific list; decorator enforces "view_whatsapplist".
Logging category: None


add_members_to_whatsapp_list
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.change_whatsapplist")
Internal permission checks:
None
Explanation: Adds phone numbers to existing WhatsApp list; requires "change_whatsapplist" via decorator.
Logging category: WhatsApp Management
delete_whatsapp_list_member
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.change_whatsapplist")
Internal permission checks:
None
Explanation: Removes a specific member from WhatsApp list; requires "change_whatsapplist".
Logging category: WhatsApp Management
import_csv_to_whatsapp_list
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp.change_whatsapplist")
Internal permission checks:
None
Explanation: Bulk imports CSV contacts into WhatsApp list with phone normalization; permission enforced by decorator "change_whatsapplist".
Logging category: WhatsApp Management














WhatsApp Campaigns Management

create_whatsapp_campaign
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.add_whatsappcampaign")
Internal permission checks:
None
Explanation: Creates campaign and auto-populates recipients from WhatsApp list; requires "add_whatsappcampaign". Initial status set to SCHEDULED if scheduled_at provided, otherwise DRAFT.
Logging category: WhatsApp Campaigns
update_whatsapp_campaign
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.change_whatsappcampaign")
Internal permission checks:
None
Explanation: Updates campaign fields and re-syncs recipients if whatsapp_list changed; requires "change_whatsappcampaign".
Logging category: WhatsApp Campaigns

list_whatsapp_campaigns
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsappcampaign")
Internal permission checks:
None
Explanation: Paginated campaign listing; decorator enforces "view_whatsappcampaign".
Logging category: None
get_whatsapp_campaign
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.view_whatsappcampaign")
Internal permission checks:
None
Explanation: Returns detailed campaign information including recipients; permission via decorator.
Logging category: None

send_whatsapp_campaign
Decorator permissions:
IsAuthenticated
require_permissions("whatsapp_service.change_whatsappcampaign")
Internal permission checks:
Status validation (only DRAFT or SCHEDULED allowed unless force=true)
Recipient count validation (must have recipients)
Explanation: Triggers campaign sending via Celery task; requires "change_whatsappcampaign". Transitions campaign status to SENDING and enqueues batched message delivery.
Logging category: WhatsApp Campaigns

Lead Management


1) add_lead
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.add_lead")
    - Internal permission checks:
      - None (validates input and creates related objects but no extra permission checks)
    - Explanation: Requires "add_lead" permission purely creation logic with input validation.
    - Logging category: Lead Management

2) update_lead
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.change_lead")
    - Internal permission checks:
      - ("lead_management.change_lead_status") — enforced if status is being changed
      - Branch existence validation when updating branch (no extra permission)
    - Explanation: Requires "change_lead" additional runtime permission required to change status.
    - Logging category: Lead Management

3) delete_lead
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.delete_lead")
    - Internal permission checks:
      - None (validates lead existence only)
    - Explanation: Requires "delete_lead" no further permission checks inside.
    - Logging category: None

4) list_leads
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - view_org_leads , view_own_leads , view_group_leads ===> any one of them is applied here while listing leads
    - Explanation: restricted by scope returned from build_lead_scope_q intenral permissions
    - Logging category: None

5) list_leads_grid
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      -  view_org_leads , view_own_leads , view_group_leads ===> any one of them is applied here while listing leads
    - Explanation: Grid/listing endpoint with same scope-based access control as list_leads.
    - Logging category: None


6) view_lead
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      -  lead_management.view_org_leads , lead_management.view_own_leads , lead_management.view_group_leads ===> any one of them is applied here while listing leads to determine which scope access the user have
    - Logging category: None

7) deduplicate_all_leads
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management_lead.merge_leads")
    - Internal permission checks:
      - None (validates request body and applies merging logic; no runtime permission checks beyond decorator)
    - Explanation: Requires merge_leads-ish permission (decorator uses "lead_management_lead.merge_leads") dry-run vs apply controlled by request body.
    - Logging category: None

8) add_note
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.add_leadnote")
    - Internal permission checks:
      - None (validates lead existence only)
    - Explanation: Requires "add_leadnote" creates a LeadNote for a lead.
    - Logging category: Lead Management

9) update_note
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.change_leadnote")
    - Internal permission checks:
      - None (validates note existence only)
    - Explanation: Requires "change_leadnote" performs partial update via serializer.
    - Logging category: Lead Management

10) delete_notes
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.delete_leadnote")
    - Internal permission checks:
      - None (validates note IDs and existence)
    - Explanation: Requires "delete_leadnote" deletes provided note IDs after validation.
    - Logging category: Lead Management

11) add_source
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.add_source")
    - Internal permission checks:
      - None (validates serializer only)
    - Explanation: Requires "add_source" creates a new Source.
    - Logging category: Lead Management

12) list_sources
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.list_sources")
    - Internal permission checks:
      - None (validates optional lead existence when reordering results but no extra permission checks)
    - Explanation: Requires "list_sources" paginates sources and, if lead_id + page==1 present, moves that lead's source to the top of the response.
    - Logging category: None

13) update_source
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.change_source")
    - Internal permission checks:
      - None (validates source existence only)
    - Explanation: Requires "change_source" updates source via serializer.
    - Logging category: Lead Management

14) delete_source
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.delete_source")
    - Internal permission checks:
      - None (validates source existence only)
    - Explanation: Requires "delete_source" deletes the source.
    - Logging category: Lead Management

15) assign_lead
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.assign_leads_assignee")
    - Internal permission checks:
      - None (validates lead and user existence; no additional permission checks)
    - Explanation: Requires "assign_leads_assignee" assigns a lead to a user and logs assignment.
    - Logging category: Lead Management

16) export_leads_csv
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("lead_management.export_leads")
    - Internal permission checks:
      - None (streams CSV of leads; access limited by decorator and any scope logic inside fetch_lead_chunk if implemented)
    - Explanation: Requires "export_leads" returns a CSV StreamingHttpResponse and logs export action.
    - Logging category: Lead Management











Task Management


1) create_task
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("tasks_management.add_task")
    - Internal permission checks:
      - None (no additional permission checks inside function)
    - Explanation: Requires authenticated user with "tasks_management.add_task" permission. No object-level checks; the created task is assigned created_by/updated_by from request.user.
    - Logging category: Task Management

2) update_task
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("tasks_management.change_task")
    - Internal permission checks:
      - If status is being changed: ("tasks_management.change_task_status") is required.
    - Explanation: Requires "change_task" permission to update task fields. If updating status, an additional permission change_task_status is enforced. Comments handling supports replace_comments flag. Updates updated_by to request.user.
    - Logging category: Task Management

3) delete_task
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("tasks_management.delete_task")
    - Internal permission checks:
      - None (no additional permission checks inside function)
    - Explanation: Requires "delete_task" permission; deletes the task if found.
    - Logging category: Task Management

4) view_task
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - tasks_management.view_own_tasks, tasks_management.view_org_tasks, tasks_management.view_group_tasks ====> any one of them is applied here while listing leads to determine which scope access the user have
    - Explanation: object-level enforcement via scope_q to ensure the specific task is within the user's scope unless the user is superuser or has view_org_tasks.
    - Logging category: None

5) list_tasks
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - tasks_management.view_own_tasks, tasks_management.view_org_tasks, tasks_management.view_group_tasks ====> any one of them is applied here while listing leads to determine which scope access the user have
    - Explanation: applies scope_q to limit listed tasks to the user's allowed scope. Supports search, status/priority/assigned_to filters and sorting.
    - Logging category: None

6) list_tasks_grid
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - tasks_management.view_own_tasks, tasks_management.view_org_tasks, tasks_management.view_group_tasks ====> any one of them is applied here while listing leads to determine which scope access the user have
    - Explanation: enforces scope-based filtering. Supports grouped-by-status or cursor pagination (status_pagination + last_id), date/priority/assigned_to/search filters and per-status paging.
    - Logging category: None













User Management


1) login
    - Decorator permissions:
      - AllowAny
    - Internal permission checks:
      - checks user.is_active; validates credentials (username/email + password)
    - Explanation: Public endpoint for authenticating users; still enforces that the account is active before issuing tokens.
    - Logging category: None

2) add_user
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.add_user")
    - Internal permission checks:
      - None
    - Explanation: Requires "user_management.add_user" to create new users assigns groups/permissions if provided.
    - Logging category: User Management

3) edit_user
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.change_user")
    - Internal permission checks:
      - None
    - Explanation: Requires change permission to update fields; no extra object-level checks (updates only provided fields).
    - Logging category: User Management

4) deactivate_user
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.disable_enable_user")
    - Internal permission checks:
      - None
    - Explanation: Requires disable/enable permission to set is_active=False on target user.
    - Logging category: User Management

5) reactivate_user
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.disable_enable_user")
    - Internal permission checks:
      - None
    - Explanation: Requires same disable/enable permission to set is_active=True on target user.
    - Logging category: User Management

6) view_user
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.view_user")
    - Internal permission checks:
      - if user.is_superuser => returns all permissions filtered by APP_MODULES
      - otherwise unions direct user_permissions and group permissions
    - Explanation: Requires "view_user" permission list returned is scoped — superusers get all APP_MODULES permissions, others see union of their direct and group permissions. Additional object-level checks may be needed client-side/backend to control access to specific user records.
    - Logging category: None

7) list_users
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.list_user")
    - Internal permission checks:
      - supports exclude_group_id filter (excludes users in that group)
    - Explanation: Listing requires "list_user" no further permission-scope enforcement in this view beyond optional filtering.
    - Logging category: None

8) change_user_password
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.reset_user_password")
    - Internal permission checks:
      - None
    - Explanation: Admin-style password reset for another user; requires "reset_user_password".
    - Logging category: User Management

9) change_personal_password
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.reset_user_password")
    - Internal permission checks:
      - verifies old_password via user.check_password
    - Explanation: Allows a user to change their own password after validating current password; uses same require_permission string as admin reset.
    - Logging category: User Management









Permission Management

1) list_permissions
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.view_permission")
    - Internal permission checks:
      - if exclude_permissions_of_user_id provided:
        - If target user is superuser => returns [] immediately (special-cased)
        - Otherwise excludes permissions assigned directly or via groups to that user
      - if exclude_permissions_of_group_id provided: excludes group.permissions
      - filters by content_type__app_label__in=APP_MODULES and optional name search
    - Explanation: Enumerates permissions within APP_MODULES; can exclude permissions already held by a user or group; superuser special-case returns empty exclusion result.
    - Logging category: None

2) assign_permission
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.edit_user_permissions")
    - Internal permission checks:
      - None (adds provided permission IDs to user.user_permissions)
    - Explanation: Grants permissions to a user without additional validation of the permission IDs beyond DB lookup; requires "edit_user_permissions".
    - Logging category: Permission Management

3) remove_permission
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.edit_user_permissions")
    - Internal permission checks:
      - None (removes permission_id from user.user_permissions)
    - Explanation: Removes a permission from a user by id; requires "edit_user_permissions".
    - Logging category: Permission Management

4) list_user_permissions
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.view_permission")
    - Internal permission checks:
      - if user.is_superuser => returns all permissions filtered by APP_MODULES
      - otherwise unions direct user_permissions and permissions via groups
    - Explanation: Returns the effective permissions for a target user; superuser gets all APP_MODULES permissions, others get combined direct+group permissions.
    - Logging category: None









Group Management

1) list_groups
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.view_group")
    - Internal permission checks:
      - None; annotates groups with total_users via Count('user')
    - Explanation: Lists groups with user counts; requires "view_group" .
    - Logging category: None

2) get_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.view_group")
    - Internal permission checks:
      - None; annotates the specific group with total_users
    - Explanation: Fetches single group details; requires "view_group".
    - Logging category: None


3) create_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.add_group")
    - Internal permission checks:
      - None; creates group, assigns permission_ids and user_ids if provided
    - Explanation: Creates a group and optionally attaches permissions/users; requires "add_group".
    - Logging category: Group Management

4) delete_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.delete_group")
    - Internal permission checks:
      - None
    - Explanation: Deletes the named group; requires "delete_group".
    - Logging category: Group Management

5) update_group_name
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.change_group")
    - Internal permission checks:
      - None
    - Explanation: Updates group's name (via serializer/partial update); requires "change_group".
    - Logging category: Group Management

6) assign_permissions_to_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.assign_group_permissions")
    - Internal permission checks:
      - None (iterates provided IDs and adds if exists)
    - Explanation: Adds permissions to a group; requires "assign_group_permissions".
    - Logging category: Group Management

7) remove_permissions_from_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.remove_group_permissions")
    - Internal permission checks:
      - None (iterates provided IDs and removes if exists)
    - Explanation: Removes permissions from a group; requires "remove_group_permissions".
    - Logging category: Group Management

8) add_user_to_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.add_remove_group_members")
    - Internal permission checks:
      - None
    - Explanation: Adds one user to a group; requires "add_remove_group_members".
    - Logging category: Group Management

9) add_users_to_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.add_remove_group_members")
    - Internal permission checks:
      - None (adds multiple users to group)
    - Explanation: Batch add users to a group; requires "add_remove_group_members".
    - Logging category: Group Management

10) remove_user_from_group
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("user_management.add_remove_group_members")
    - Internal permission checks:
      - None
    - Explanation: Removes a user from a group; requires "add_remove_group_members".
    - Logging category: None

11) list_group_users
    - Decorator permissions:
      - IsAuthenticated
      - require_permissions("auth.view_group")
    - Internal permission checks:
      - None (paginates group.user_set)
    - Explanation: Lists users in a group; requires "view_group" .
    - Logging category: None

12) profile
    - Decorator permissions:
      - IsAuthenticated
    - Internal permission checks:
      - None
    - Explanation: Returns the authenticated user's profile; no additional require_permissions decorator used.
    - Logging category: None






list_ad_accounts ===> ads_management.view_tenantmetaadaccount
create_ads_campaign ===>  ads_management.add_metacampaign
update_ads_campaign ===>  ads_management.change_metacampaign
list_ads_campaigns ===>  ads_management.view_metacampaign
get_ad_campaign ===>  ads_management.view_metacampaign
delete_ad_campaign ===>  ads_management.delete_metacampaign
create_ads_adset ===>  ads_management.add_metaadset
update_ads_adset ===>  ads_management.change_metaadset
list_ads_adsets ===>  ads_management.view_metaadset
get_ads_adset ===>  ads_management.view_metaadset
delete_ads_adset ===>  ads_management.delete_metaadset
search_adset_interests ===>  ads_management.add_metaadset
search_adset_geo_locations ===>  ads_management.add_metaadset
create_ad ===>  ads_management.add_metaad
update_ad ===>  ads_management.change_metaad
list_ads ===>  ads_management.view_metaad
get_ad ===>  ads_management.view_metaad
delete_ad ===>  ads_management.delete_metaad













KPI Management

list_report_pipelines
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.view_kpi_pipelines")
Internal permission checks:
None
Explanation: Lists all KPI pipelines with optional filters for dashboard-only and name search; decorator enforces "view_kpi_pipelines".
Logging category: None
list_all_tables
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.view_kpipipeline")
Internal permission checks:
None
Explanation: Returns all available Django models that can be used as data sources for KPI pipelines; read-only permission enforced.
Logging category: None
create_report_pipeline
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.add_kpipipeline")
Internal permission checks:
Duplicate name check (prevents creating pipeline with existing name)
Explanation: Creates a new KPI pipeline with table, conditional, and groupby blocks; requires "add_kpipipeline". Validates pipeline configuration before saving.
Logging category: None
update_report_pipeline
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
None
Explanation: Updates existing KPI pipeline name and/or block configuration; requires "change_kpipipeline". Re-validates pipeline after changes.
Logging category: None
get_model_fields
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.view_kpipipeline")
Internal permission checks:
None
Explanation: Retrieves available fields for a specified Django model; requires app_label and model_name query parameters; read-only access.
Logging category: None
add_condition
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
None
Explanation: Adds filter conditions to an existing KPI pipeline; requires "change_kpipipeline".
Logging category: None
add_grouping
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
Grouping validation (group_fields cannot be empty)
Explanation: Adds grouping and aggregation blocks to KPI pipeline; requires "change_kpipipeline". Runtime check ensures group_fields are provided.
Logging category: None
execute
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
None
Explanation: Executes a saved KPI pipeline and returns results as list/dict format based on pipeline type; requires "change_kpipipeline".
Logging category: None
clear_conditions
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
None
Explanation: Removes all conditional filters from a KPI pipeline; requires "change_kpipipeline".
Logging category: None
clear_groupings
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.change_kpipipeline")
Internal permission checks:
None
Explanation: Removes all grouping blocks from a KPI pipeline; requires "change_kpipipeline".
Logging category: None
add_to_dashboard
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.pin_unpin_to_dashboard")
Internal permission checks:
Grouping block existence check (pipeline must have grouping to be added)
Dashboard capacity check (max 6 reports)
Explanation: Adds KPI pipeline to dashboard with chart type specification; requires "pin_unpin_to_dashboard". Runtime checks ensure pipeline has grouping and dashboard is not full.
Logging category: None
remove_from_dashboard
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.pin_unpin_to_dashboard")
Internal permission checks:
None
Explanation: Removes KPI pipeline from dashboard by dashboard report ID; requires "pin_unpin_to_dashboard".
Logging category: None
run_report
Decorator permissions:
IsAuthenticated
require_permissions("kpis_management.add_kpipipeline")
Internal permission checks:
Grouping validation (group_fields cannot be empty)
Explanation: Executes an ad-hoc KPI pipeline without saving; requires "add_kpipipeline". Validates and executes blocks immediately.
Logging category: None
get_report
Decorator permissions:
require_permissions("kpis_management.view_kpipipeline")
Internal permission checks:
None
Explanation: Retrieves details of a specific KPI pipeline by ID; requires "view_kpipipeline". Note: Missing IsAuthenticated decorator.
Logging category: None
get_dashboard_reports
Decorator permissions:
IsAuthenticated
Internal permission checks:
None
Explanation: Retrieves comprehensive dashboard data including aggregated counts (leads, appointments, assignees, users) with daily breakdowns for last 7 days plus pinned KPI reports; no specific permission required (view only).
Logging category: None

