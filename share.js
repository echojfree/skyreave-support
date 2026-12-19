// Fragment links preserve the reader's language without cookies or local storage.
function updateLanguage() {
  const target = document.getElementById(location.hash.slice(1))
  const zh = !!target?.closest('#zh')
  const root = document.documentElement
  root.lang = zh ? 'zh-Hans' : 'en'
  root.dataset.locale = zh ? 'zh' : 'en'
  document.title = zh ? chineseTitle : englishTitle
  if (target) target.scrollIntoView({block: 'start'})
}
const englishTitle = document.title
const chineseTitle = document.querySelector('#zh .paper h1')?.textContent
  ? 'Skyreave · ' + document.querySelector('#zh .paper h1').textContent
  : 'Skyreave · 科幻第一人称射击与好友联机'
updateLanguage()
window.addEventListener('hashchange', updateLanguage)

for (const link of document.querySelectorAll('[data-share]')) {
  const result = document.getElementById(link.getAttribute('aria-controls'))
  const zh = !!link.closest('#zh')
  if (!navigator.share) link.textContent = zh ? '复制攻略链接' : 'Copy guide link'
  link.addEventListener('click', async event => {
    event.preventDefault()
    result.textContent = ''
    const url = link.href
    try {
      if (navigator.share) {
        await navigator.share({ title: zh ? 'Skyreave · 四城攻略' : 'Skyreave · Four-City Circuit guide', url })
      } else {
        await navigator.clipboard.writeText(url)
        result.textContent = zh ? '已复制攻略链接' : 'Guide link copied'
      }
    } catch (error) {
      if (error.name !== 'AbortError') result.textContent = (zh ? '请手动复制链接 ' : 'Copy this link manually ') + url
    }
  })
}
