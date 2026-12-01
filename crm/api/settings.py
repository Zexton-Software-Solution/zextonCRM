import frappe


@frappe.whitelist()
def create_email_account(data: dict):
	service = data.get("service")
	service_config = email_service_config.get(service)
	if service == "SMTP":  # any mail server: addresses, ports and encryption come from the form
		service_config = {field: data.get(field) for field in SMTP_FIELDS}
		service_config["service"] = ""
		if not service_config["smtp_server"]:
			frappe.throw(frappe._("SMTP server is required"))
	if not service_config:
		return "Service not supported"

	try:
		email_doc = frappe.get_doc(
			{
				"doctype": "Email Account",
				"email_id": data.get("email_id"),
				"email_account_name": data.get("email_account_name"),
				"service": service,
				"enable_incoming": data.get("enable_incoming"),
				"enable_outgoing": data.get("enable_outgoing"),
				"default_incoming": data.get("default_incoming"),
				"default_outgoing": data.get("default_outgoing"),
				"email_sync_option": "ALL",
				"initial_sync_count": 100,
				"create_contact": 1,
				"track_email_status": 1,
				"use_tls": 1,
				"use_imap": 1,
				"smtp_port": 587,
				**service_config,
			}
		)
		email_doc.password = data.get("password")
		if email_doc.email_server:  # a send-only SMTP account has no inbox to check
			email_doc.append("imap_folder", {"append_to": "CRM Lead", "folder_name": "INBOX"})
			# validate whether the credentials are correct
			email_doc.get_incoming_server()

		# if correct credentials, save the email account
		email_doc.save()
	except Exception as e:
		frappe.throw(str(e))


SMTP_FIELDS = ("smtp_server", "smtp_port", "use_tls", "use_ssl_for_outgoing", "email_server", "incoming_port",
	"use_imap", "use_ssl", "use_starttls")

email_service_config = {
	"GMail": {
		"email_server": "imap.gmail.com",
		"use_ssl": 1,
		"smtp_server": "smtp.gmail.com",
	},
	"Outlook": {
		"email_server": "imap-mail.outlook.com",
		"use_ssl": 1,
		"smtp_server": "smtp-mail.outlook.com",
	},
	"Sendgrid": {
		"smtp_server": "smtp.sendgrid.net",
		"smtp_port": 587,
	},
	"SparkPost": {
		"smtp_server": "smtp.sparkpostmail.com",
	},
	"Yahoo": {
		"email_server": "imap.mail.yahoo.com",
		"use_ssl": 1,
		"smtp_server": "smtp.mail.yahoo.com",
		"smtp_port": 587,
	},
	"Yandex": {
		"email_server": "imap.yandex.com",
		"use_ssl": 1,
		"smtp_server": "smtp.yandex.com",
		"smtp_port": 587,
	},
}
