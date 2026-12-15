const share = document.getElementById('share')
const result = document.getElementById('result')
const guide = 'https://echojfree.github.io/skyreave-support/#guide'
if (!navigator.share) share.textContent = '复制攻略链接'
share.addEventListener('click', async event => {
  event.preventDefault()
  result.textContent = ''
  try {
    if (navigator.share) {
      await navigator.share({ title: '灼空战线 · 首发八星挑战', text: '四座城十二颗星，你准备先拿哪八颗？', url: guide })
    } else {
      await navigator.clipboard.writeText(guide)
      result.textContent = '已复制攻略链接'
    }
  } catch (error) {
    if (error.name !== 'AbortError') result.textContent = '可长按或选中复制 ' + guide
  }
})
