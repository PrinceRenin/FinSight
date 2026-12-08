// Points the Download button at the newest release's installer. Pre-releases count too: GitHub's
// /releases/latest link skips them. Without this script, or if GitHub can't be reached, the button
// opens the Releases page instead.
(() => {
  'use strict'
  const REPO = 'PrinceRenin/FinSight'
  const INSTALLER = /_x64-setup\.exe$/i
  const $ = (id) => document.getElementById(id)

  const size = (bytes) => `${Math.round(bytes / 1048576)} MB`
  const day = (iso) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })

  fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, {
    headers: { Accept: 'application/vnd.github+json' },
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((releases) => {
      for (const release of releases) {
        if (release.draft) continue
        const asset = (release.assets || []).find((a) => INSTALLER.test(a.name))
        if (!asset) continue
        const version = String(release.tag_name || '').replace(/^v/, '')
        const button = $('download')
        button.href = asset.browser_download_url
        $('download-label').textContent = `Download FinSight ${version}`
        const parts = ['Windows 10 or 11, 64-bit', size(asset.size), `released ${day(release.published_at)}`]
        if (release.prerelease) parts.push('early release')
        $('download-meta').textContent = parts.join(' · ')
        $('notes-link').href = release.html_url
        $('notes-link').textContent = `What's new in ${version}, and its SHA-256`
        $('download-notes').hidden = false
        return
      }
    })
    .catch(() => { /* keep the link to the Releases page */ })
})()
