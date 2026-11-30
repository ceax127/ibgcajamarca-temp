type Gtag = (command: 'event' | 'set', name: string, params: Record<string, unknown>) => void

function getGtag(): Gtag | undefined {
  return (window as unknown as { gtag?: Gtag }).gtag
}

/**
 * Sends a Google Ads conversion event (the base Google tag lives in
 * index.html). A no-op outside production builds so local testing can't
 * register fake conversions in the Google Ads account.
 */
export function trackConversion(sendTo: string) {
  if (!import.meta.env.PROD || !sendTo) return
  getGtag()?.('event', 'conversion', { send_to: sendTo })
}

// Normalization from Google's guide for enhanced conversions with the Google
// tag: trim, lowercase, and drop the dots before the domain for gmail.com /
// googlemail.com. (Its API guide also strips "+tag"; the tag guide doesn't.)
function normalizeEmail(email: string): string {
  const value = email.trim().toLowerCase()
  const at = value.lastIndexOf('@')
  if (at < 0) return value
  let local = value.slice(0, at)
  const domain = value.slice(at + 1)
  if (domain === 'gmail.com' || domain === 'googlemail.com') local = local.replace(/\./g, '')
  return `${local}@${domain}`
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Conversion with enhanced-conversions user data. The email is hashed here,
 * so the plain address never leaves the browser towards Google; the hash is
 * set before the conversion fires, as Google requires.
 */
export async function trackConversionWithEmail(sendTo: string, email: string) {
  if (!import.meta.env.PROD || !sendTo || !email) return
  const gtag = getGtag()
  if (!gtag) return
  try {
    gtag('set', 'user_data', { sha256_email_address: await sha256Hex(normalizeEmail(email)) })
  } catch {
    // crypto.subtle missing (very old browser): still count the conversion.
  }
  gtag('event', 'conversion', { send_to: sendTo })
}
