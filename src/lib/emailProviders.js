import { EMAIL_PROVIDER, EMAIL_FORM_ACTION } from '../config'

// Field names each provider expects. You shouldn't need to touch this.
const PROVIDERS = {
  formspree: (name, email, source) => ({ name, email, source }),
  mailerlite: (name, email) => ({ 'fields[name]': name, 'fields[email]': email, 'ml-submit': '1', anticsrf: 'true' }),
  convertkit: (name, email) => ({ first_name: name, email_address: email }),
}

/**
 * Sends a signup to the configured provider.
 * Resolves on success, throws an Error with a friendly message on failure.
 */
export async function submitSignup({ name, email, source }) {
  // Demo mode: no endpoint configured yet, so pretend it worked.
  if (!EMAIL_FORM_ACTION) {
    console.info('[EmailSignup] Demo mode: set EMAIL_FORM_ACTION in src/config.js to collect emails.', { name, email, source })
    await new Promise((r) => setTimeout(r, 700))
    return
  }

  const build = PROVIDERS[EMAIL_PROVIDER] || PROVIDERS.formspree
  const body = new FormData()
  Object.entries(build(name, email, source)).forEach(([k, v]) => body.append(k, v))

  let res
  try {
    res = await fetch(EMAIL_FORM_ACTION, {
      method: 'POST',
      body,
      headers: { Accept: 'application/json' },
    })
  } catch {
    throw new Error('Couldn’t reach the server. Check your connection and try again.')
  }

  if (!res.ok) {
    throw new Error('Something went wrong on our side. Please try again in a moment.')
  }

  // MailerLite returns 200 with { success: false } when the email is invalid
  const data = await res.json().catch(() => ({}))
  if (data && data.success === false) {
    throw new Error('That email didn’t go through. Please double-check it.')
  }
}
