import { validateEmail } from '../../utils'

import LogoGmail from '../../../public/images/gmail.png'
import LogoOutlook from '../../../public/images/outlook.png'
import LogoSendgrid from '../../../public/images/sendgrid.png'
import LogoSparkpost from '../../../public/images/sparkpost.webp'
import LogoYahoo from '../../../public/images/yahoo.png'
import LogoYandex from '../../../public/images/yandex.png'
import LogoSmtp from '../../../public/images/smtp.svg'

const fixedFields = [
  {
    label: __('Account Name'),
    name: 'email_account_name',
    type: 'text',
    placeholder: __('Support / Sales'),
  },
  {
    label: __('Email ID'),
    name: 'email_id',
    type: 'email',
    placeholder: 'johndoe@example.com',
  },
]

export const incomingOutgoingFields = [
  {
    label: __('Enable Incoming'),
    name: 'enable_incoming',
    type: 'checkbox',
    description: __('If enabled, emails will be pulled from this account.'),
  },
  {
    label: __('Enable Outgoing'),
    name: 'enable_outgoing',
    type: 'checkbox',
    description: __(
      'If enabled, outgoing emails can be sent from this account.',
    ),
  },
  {
    label: __('Default Incoming'),
    name: 'default_incoming',
    type: 'checkbox',
    description: __(
      'If enabled, all replies to your company (eg: replies@yourcompany.com) will come to this account. Note: Only one account can be default incoming.',
    ),
  },
  {
    label: __('Default Outgoing'),
    name: 'default_outgoing',
    type: 'checkbox',
    description: __(
      'If enabled, all outgoing emails will be sent from this account. Note: Only one account can be default outgoing.',
    ),
  },
  {
    label: __('Create Lead from Incoming Emails'),
    name: 'create_lead_from_incoming_email',
    type: 'checkbox',
    description: __(
      'If enabled, a lead will be automatically created when an incoming email is received from an unknown contact.',
    ),
    condition: (state) => state.enable_incoming,
  },
]

export const popularProviderFields = [
  ...fixedFields,
  {
    label: __('Password'),
    name: 'password',
    type: 'password',
    placeholder: '********',
  },
]

// any mail server: the addresses and ports from the email provider
export const customProviderFields = [
  ...popularProviderFields,
  {
    label: __('SMTP server (sending)'),
    name: 'smtp_server',
    type: 'text',
    placeholder: 'smtp.yourdomain.com',
  },
  {
    label: __('SMTP port'),
    name: 'smtp_port',
    type: 'number',
    placeholder: '587',
  },
  {
    label: __('IMAP server (receiving, optional)'),
    name: 'email_server',
    type: 'text',
    placeholder: 'imap.yourdomain.com',
  },
  {
    label: __('IMAP port'),
    name: 'incoming_port',
    type: 'number',
    placeholder: '993',
  },
]

/** Server fields saved on the Email Account. Encryption follows the port:
 * SMTP 465 = SSL, any other (587, 2525, 25) = STARTTLS; IMAP 143 = STARTTLS, any other (993) = SSL. */
export function serverSettings(state) {
  const smtp = Number(state.smtp_port) || 587
  const imap = Number(state.incoming_port) || 993
  return {
    smtp_server: (state.smtp_server || '').trim(),
    smtp_port: smtp,
    use_ssl_for_outgoing: smtp === 465 ? 1 : 0,
    use_tls: smtp === 465 ? 0 : 1,
    email_server: (state.email_server || '').trim() || null,
    incoming_port: imap,
    use_imap: 1,
    use_ssl: imap === 143 ? 0 : 1,
    use_starttls: imap === 143 ? 1 : 0,
  }
}

export const services = [
  {
    name: 'GMail',
    label: 'Gmail',
    icon: LogoGmail,
    info: __(
      'Setting up GMail requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://support.google.com/accounts/answer/185833',
    custom: false,
  },
  {
    name: 'Outlook',
    icon: LogoOutlook,
    info: __(
      'Setting up Outlook requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://support.microsoft.com/en-us/account-billing/how-to-get-and-use-app-passwords-5896ed9b-4263-e681-128a-a6f2979a7944',
    custom: false,
  },
  {
    name: 'Sendgrid',
    icon: LogoSendgrid,
    info: __(
      'Setting up Sendgrid requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://sendgrid.com/docs/ui/account-and-settings/two-factor-authentication/',
    custom: false,
  },
  {
    name: 'SparkPost',
    icon: LogoSparkpost,
    info: __(
      'Setting up Sparkpost requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://support.sparkpost.com/docs/my-account-and-profile/enabling-two-factor-authentication',
    custom: false,
  },
  {
    name: 'Yahoo',
    icon: LogoYahoo,
    info: __(
      'Setting up Yahoo requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://help.yahoo.com/kb/SLN15241.html',
    custom: false,
  },
  {
    name: 'Yandex',
    icon: LogoYandex,
    info: __(
      'Setting up Yandex requires you to enable two factor authentication and app specific passwords. Read more',
    ),
    link: 'https://yandex.com/support/id/authorization/app-passwords.html',
    custom: false,
  },
  {
    name: 'SMTP',
    icon: LogoSmtp,
    info: __(
      'Any mail server: enter the SMTP (and, to receive mail, IMAP) server and port your email provider gives you. Read more',
    ),
    link: 'https://support.zexton.com',
    custom: true,
  },
]

export const emailIcon = {
  GMail: LogoGmail,
  Outlook: LogoOutlook,
  Sendgrid: LogoSendgrid,
  SparkPost: LogoSparkpost,
  Yahoo: LogoYahoo,
  Yandex: LogoYandex,
  SMTP: LogoSmtp,
  '': LogoSmtp, // any mail server (service left blank)
}

export function validateInputs(state, isCustom) {
  if (!state.email_account_name) {
    return __('Account name is required')
  }
  if (!state.email_id) {
    return __('Email ID is required')
  }
  const validEmail = validateEmail(state.email_id)
  if (!validEmail) {
    return __('Invalid email ID')
  }
  if (!state.password) {
    return __('Password is required')
  }
  if (isCustom && !(state.smtp_server || '').trim()) {
    return __('SMTP server is required')
  }
  if (isCustom && state.enable_incoming && !(state.email_server || '').trim()) {
    return __('IMAP server is required to receive email')
  }
  return ''
}
