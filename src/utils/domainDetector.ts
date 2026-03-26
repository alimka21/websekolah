export function getCurrentDomain(): string {
  const urlParams = new URLSearchParams(window.location.search);
  const overrideDomain = urlParams.get('domain');
  if (overrideDomain) {
    return overrideDomain;
  }
  return window.location.hostname;
}
