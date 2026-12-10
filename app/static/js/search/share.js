'use strict';

// Bagikan pencarian yang sedang tampil: menu berbagi perangkat (Web Share API), atau salin ke clipboard.

/** Tautan pencarian ini, dibangun dari parameternya (sama dengan favorit), atau null bila tidak bisa dibagikan. */
function shareUrl() {
  const fav = currentFavorite();
  if (!fav) return null;
  const q = new URLSearchParams(fav.query);
  if (fav.area_label) q.set('area_label', fav.area_label);
  return `${location.origin}${location.pathname}?${q}`;
}

/** Tombol bagikan tersembunyi bila pencarian tidak punya tautan (mis. kategori Q-ID bebas). */
function updateShareButton() {
  $('btn-bagikan')?.classList.toggle('hidden', !shareUrl());
}

async function shareSearch() {
  const url = shareUrl();
  if (!url) return;
  const p = State.params;
  const text = msg('share-text', p.klasterLabel, p.wilayahNama);
  if (navigator.share) {
    try {
      await navigator.share({ title: text, text, url });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;  // menu berbagi ditutup pengguna
    }
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    showToast(msg('share-copied'));
  } catch {
    showToast(msg('share-copy-failed'), { type: 'error' });
  }
}

function initShare() {
  $('btn-bagikan')?.addEventListener('click', shareSearch);
}
