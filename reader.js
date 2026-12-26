let current = '',
  tab,
  book,
  page,
  zoom,
  target
function openQuestion(id, section = 'question') {
  current = id
  tab = section
  const q = bank[id]
  target =
    tab === 'question'
      ? [q.p, q.y, 'de']
      : tab === 'alt'
        ? [q.p - 1, q.y, 'nhdt']
        : tab === 'second'
          ? [...q.b, 'ontap']
          : q.a
  openPage(target[2] || 'giai', target[0])
}
function openPage(doc, n) {
  book = doc
  page = Number(n)
  zoom = 1
  const q = bank[current]
  const t = (key, name) => `<button data-tab="${key}" aria-pressed="${key === tab}">${name}</button>`
  viewer.innerHTML = `<div class="readHead"><strong>${q ? 'Câu ' + current + ' · ' + q.title : titleOf(doc)}</strong>
   ${q ? mark(current, 'save') + mark(current, 'done') : ''}${control('x', 'Đóng', 'data-act="close"')}</div>
  ${q ? `<div class="tabs">${t('question', 'Đề tr. ' + q.p)}${t('answer', (current === '4.8' ? 'Tham khảo' : 'Lời giải') + ' tr. ' + q.a[0])}${t('review', 'Kiến thức')}${t('alt', 'NHĐT tr. ' + (q.p - 1))}${q.b ? t('second', 'Ôn cuối kỳ tr. ' + q.b[0]) : ''}</div>` : ''}
  <div id="notice"></div><div id="paper"></div>
  <div class="readTools"></div>`
  if (!viewer.open) viewer.showModal()
  viewer.querySelector('.tabs [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  if (q && tab === 'review') {
    $('#paper').innerHTML = `<div class="review">${q.text ? '<b>' + q.text + '</b>' : ''}
    ${quickCheck(current)}
    ${related(current)
      .map((g) => `<div><h3>${g.name}</h3><p>${g.tip}</p><div class="refs">${refButtons(g.refs)}</div></div>`)
      .join('')}</div>`
    $('.readTools').hidden = true
    return
  }
  loadPage()
}
function loadPage() {
  const total = docs[book][0]
  const focus = current && page === target[0]
  const isAnswer = current && ['answer', 'second'].includes(tab)
  const note = focus && isAnswer && notes[current]
  const holder = $('#paper')
  $('#notice').innerHTML = note
    ? `<div class="note">${icon('info')}<span>${notes[current]}</span></div>`
    : focus && !isAnswer && bank[current].text
      ? '<div class="prompt">' + bank[current].text + '</div>'
      : ''
  holder.innerHTML = `<div class="sheet"><img alt="${titleOf(book)}, trang ${page}">
    ${focus ? `<div class="highlight ${isAnswer ? 'sol' : ''}" style="top:${target[1] - 0.32}%"></div>` : ''}</div>`
  $('.readTools').innerHTML = `<span class="source">${titleOf(book)}</span>
    <div>${control('chevron-left', 'Trang trước', 'data-step="-1"', page === 1 ? 'disabled' : '')}
      <label><input aria-label="Số trang" type="number" id="pg" min="1" max="${total}" value="${page}"> / ${total}</label>
    ${control('chevron-right', 'Trang sau', 'data-step="1"', page === total ? 'disabled' : '')}</div>
    <div>${control('minus', 'Thu nhỏ', 'data-zoom="-1"', zoom <= 1 ? 'disabled' : '')}${control('plus', 'Phóng to', 'data-zoom="1"', zoom >= 3 ? 'disabled' : '')}</div>
    <a href="assets/${book}.pdf#page=${page}" title="Mở PDF gốc" target="_blank" rel="noopener">PDF ${icon('external-link', 15)}</a>`
  $('#pg').onchange = (e) => goPage(Number(e.target.value))
  $('#pg').onkeydown = (e) => {
    if (e.key === 'Enter') e.target.blur()
  }
  const sheet = $('.sheet'),
    img = sheet.querySelector('img')
  holder.scrollTo(0, 0)
  img.onload = () => {
    if (!sheet.isConnected) return
    if (focus) {
      const y = (sheet.clientHeight * target[1]) / 100
      if (y > holder.clientHeight * 0.3) holder.scrollTop = Math.max(0, sheet.offsetTop + y - 55)
    }
  }
  img.onerror = () => (sheet.textContent = 'Không tải được bản xem trước. Bạn có thể mở PDF gốc bên dưới.')
  img.src = 'assets/' + book + '/' + page + '.webp'
  setZoom(0)
}
function setZoom(step) {
  const holder = $('#paper')
  const ry = (holder.scrollTop + holder.clientHeight / 2) / zoom
  const rx = (holder.scrollLeft + holder.clientWidth / 2) / zoom
  zoom = Math.max(1, Math.min(3, zoom + step * 0.5))
  $('.sheet').style.width = 100 * zoom + '%'
  if (step) holder.scrollTo(rx * zoom - holder.clientWidth / 2, ry * zoom - holder.clientHeight / 2)
  $('[data-zoom="-1"]').disabled = zoom === 1
  $('[data-zoom="1"]').disabled = zoom === 3
}
function goPage(n) {
  if (!Number.isInteger(n) || n < 1 || n > docs[book][0]) {
    $('#pg').value = page
    return
  }
  page = n
  loadPage()
}
function search() {
  finder.innerHTML = `<label>${icon('search', 21)}<input type="search" placeholder="Nhập mã câu hoặc từ khóa…" aria-label="Tìm theo mã hoặc từ khóa">${control('x', 'Đóng', 'data-act="close"')}</label><div id="matches"></div>`
  const input = finder.querySelector('input')
  function update() {
    const value = input.value.trim()
    const list = ids
      .filter((id) => match(id, value))
      .sort((a, b) => Number(b === value) - Number(a === value))
    $('#matches').innerHTML =
      list
        .map(
          (id) =>
            `<button data-q="${id}"><span class="code">Câu ${id}</span>${bank[id].title}${icon('chevron-right', 16)}</button>`,
        )
        .join('') || '<div class="empty">Không tìm thấy câu phù hợp.</div>'
    $('#matches').scrollTop = 0
  }
  input.oninput = update
  input.onkeydown = (e) => {
    if (e.key === 'Enter') $('#matches button')?.click()
  }
  update()
  finder.showModal()
  input.focus()
}
function toggle(key, id) {
  const set = key === 'save' ? saved : done
  if (set.has(id)) set.delete(id)
  else set.add(id)
  persist(key === 'save' ? 'saved' : 'done', [...set])
  document.querySelectorAll('[data-' + key + '="' + id + '"]').forEach((el) => {
    const focused = document.activeElement === el
    const next = el.nextElementSibling,
      parent = el.parentElement
    el.outerHTML = mark(id, key)
    if (focused) (next?.previousElementSibling || parent.lastElementChild).focus()
  })
  header()
  if ($('#progress')) $('#progress').textContent = progress()
  if ($('#results') && ((route === 'saved' && key === 'save') || (key === 'done' && $('#status').value)))
    filter()
  if (route === 'home') home()
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) {
    if (e.target instanceof HTMLDialogElement) {
      const box = e.target.getBoundingClientRect()
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)
        e.target.close()
    }
    return
  }
  const d = b.dataset
  if (d.act === 'theme') {
    dark = !dark
    persist('dark', dark)
    header()
  }
  if (d.act === 'find') search()
  if (d.act === 'close') b.closest('dialog').close()
  if (d.act === 'reset') bankPage()
  if (d.act === 'shuffle') makeExam()
  if (d.mode) {
    mode = d.mode
    persist('mode', mode)
    home()
    $('[data-mode="' + mode + '"]').focus({ preventScroll: true })
  }
  if (d.q || d.tab) {
    if (finder.open) finder.close()
    openQuestion(d.q || current, d.tab)
  }
  if (d.doc) {
    if (viewer.open && current) {
      const id = current
      current = ''
      openPage(d.doc, d.page)
      const btn = document.createElement('button')
      btn.innerHTML = icon('arrow-left') + ' Câu ' + id
      btn.onclick = () => openQuestion(id, 'review')
      $('.readHead').prepend(btn)
    } else {
      current = ''
      openPage(d.doc, d.page)
    }
  }
  if (d.step) goPage(page + Number(d.step))
  if (d.zoom) setZoom(Number(d.zoom))
  for (const k of ['save', 'done']) if (d[k]) toggle(k, d[k])
})
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input, select')) return
  if (viewer.open) {
    if ($('#pg') && ['ArrowLeft', 'ArrowRight'].includes(e.key))
      goPage(page + (e.key === 'ArrowLeft' ? -1 : 1))
  } else if (!finder.open && e.key === '/') {
    e.preventDefault()
    search()
  }
})
