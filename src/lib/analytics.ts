// MelonUI runs zero third-party analytics or tracking beacons.
// These no-op exports keep internal component imports compiling cleanly.

export function setPosthogClient(_client: unknown) {}

export function loadGtag() {}

export function trackGtagPageView(_path: string) {}

export function trackPosthogPageView(_path: string) {}

export function trackEvent(_name: string, _props: Record<string, unknown> = {}) {}
