const campaignKey = 'fancy-eatz-campaign';
const visitorKey = 'fancy-eatz-funnel-visitor';
const countKey = 'fancy-eatz-funnel-picks';

export function tastingAttribution() {
  const params = new URLSearchParams(window.location.search);
  const source = (params.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 32);
  const campaign = (params.get('utm_campaign') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  try {
    if (source) sessionStorage.setItem(campaignKey, source + ':' + (campaign || 'untagged'));
    return sessionStorage.getItem(campaignKey) || 'direct:untagged';
  } catch { return 'direct:untagged'; }
}

export function signupSource() {
  try {
    return tastingAttribution() + ':picks-' + (sessionStorage.getItem(countKey) || '0');
  } catch { return tastingAttribution(); }
}

export function recordFunnel(event: 'visit' | 'first_pick' | 'three_picks' | 'signup', count?: number) {
  try {
    if (count !== undefined) sessionStorage.setItem(countKey, String(count));
    const attribution = tastingAttribution();
    let visitor = sessionStorage.getItem(visitorKey);
    if (!visitor) {
      visitor = crypto.randomUUID();
      sessionStorage.setItem(visitorKey, visitor);
    }
    const sentKey = [visitor, attribution, event].join(':');
    if (sessionStorage.getItem(sentKey)) return;
    void fetch('/api/tasting-event', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ attribution, visitor, event }), keepalive: true
    }).then(response => {
      if (response.ok) sessionStorage.setItem(sentKey, '1');
    }).catch(() => {});
  } catch { /* Analytics must never interfere with cooking or signing up. */ }
}

export function rememberPickCount(count: number) {
  try { sessionStorage.setItem(countKey, String(count)); } catch {}
}
