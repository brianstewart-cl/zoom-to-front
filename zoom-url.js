function toZoomAppUrl(pageUrl) {
  const url = new URL(pageUrl);
  const match = url.pathname.match(/^\/j\/(\d+)\/?$/);
  if (!match) return null;
  const params = new URLSearchParams({ action: "join", confno: match[1] });
  const pwd = url.searchParams.get("pwd");
  if (pwd) params.set("pwd", pwd);
  return `zoommtg://${url.hostname}/join?${params}`;
}

if (typeof module !== "undefined") module.exports = { toZoomAppUrl };
