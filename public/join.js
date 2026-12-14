// Only invitations eligible for links use this format. The app validates the
// address and redeems the code. Keep the fragment in the tab across installation.
export function invitation(hash) {
  const match = /^#v1\.([\w-]+)\.([\w-]{43})$/.exec(hash);
  if (!match) return null;
  try {
    const [address, code] = match.slice(1).map(value => {
      const bytes = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
      if (btoa(bytes).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '') !== value) {
        throw new Error('Invalid encoding');
      }
      return bytes;
    });
    const url = new URL(address);
    if (code.length !== 32 || !/^https?:\/\//.test(address) ||
        url.username || url.password || /[?#\s]|\/$|\/\//.test(address.slice(address.indexOf('://') + 3)) ||
        url.origin + (url.pathname === '/' ? '' : url.pathname) !== address) return null;
    return 'silo://join' + hash;
  } catch {
    return null;
  }
}

if (typeof document !== 'undefined') {
  const button = document.getElementById('open');
  const fallbackPanel = document.getElementById('fallback');
  const message = document.getElementById('message');
  const fallback = message.textContent;
  function update() {
    const link = invitation(location.hash);
    fallbackPanel.open = false;
    fallbackPanel.hidden = !link;
    if (link) button.href = link;
    else button.removeAttribute('href');
    message.textContent = link ? 'Only accept invitations from people you trust. Open the original invitation from your message to join in Silo.' : fallback;
  }
  update();
  addEventListener('hashchange', update);
}
