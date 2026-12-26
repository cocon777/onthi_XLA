const $ = (s) => document.querySelector(s)
const main = $('main'),
  viewer = $('#viewer'),
  finder = $('#finder')
const ids = Object.keys(bank)
const names = {
  de: 'Đề tự luận 2021',
  nhdt: 'NHĐT',
  giai: 'Lời giải PTIT',
  ontap: 'Ôn cuối kỳ',
  bg: 'Bài giảng',
  bt: 'Dạng bài tập',
}
const titleOf = (d) => names[d] || 'Slide chương ' + d[1]
const label = (i) => (i === 7 ? 'Bổ sung' : 'Chương 0' + (i + 1))
const icon = (s, w = 18) =>
  `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[s]}</svg>`
const control = (name, desc, action, extra = '') =>
  `<button title="${desc}" aria-label="${desc}" class="square" ${action} ${extra}>${icon(name, 20)}</button>`
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('xla.' + key)) ?? fallback
  } catch {
    return fallback
  }
}
const persist = (key, value) => {
  try {
    localStorage.setItem('xla.' + key, JSON.stringify(value))
  } catch {}
}
const saved = new Set(read('saved', [])),
  done = new Set(read('done', []))
let mode = read('mode', 'grid'),
  dark = read('dark', false),
  route,
  chapter,
  exam = []
const groups = []
const byChapter = chapters.map(([title, subtitle, list], i) => {
  const keys = new Set()
  list.forEach(([name, codes, tip, refs]) => {
    const items = codes.split(' ')
    items.forEach((id) => keys.add(id))
    groups.push({ i, name, items, tip, refs })
  })
  return [...keys]
})
const related = (id) =>
  groups.filter((g) => g.items.includes(id)).sort((a, b) => Number(a.i === 0) - Number(b.i === 0))
const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replace(/[-,]/g, ' ')
const searchData = Object.fromEntries(
  ids.map((id) => [
    id,
    norm(
      [
        'câu ' + id,
        bank[id].title,
        bank[id].text,
        ...related(id).flatMap((g) => [g.name, g.tip, chapters[g.i][0]]),
      ].join(' '),
    ),
  ]),
)
function match(id, query) {
  if (/^\d\.\d+$/.test(query.trim())) return id === query.trim()
  return norm(query.trim())
    .split(/\s+/)
    .every((word) => searchData[id].includes(word))
}
function header() {
  document.documentElement.classList.toggle('dark', dark)
  const menus = [
    ['home', 'layout-grid', 'Tổng quan'],
    ['bank', 'book-open', 'Ngân hàng câu hỏi'],
    ['saved', 'bookmark', 'Đã lưu'],
    ['docs', 'library', 'Tài liệu'],
  ]
  $('.bar').innerHTML =
    `<a href="#home" class="brand"><img src="assets/logo.svg" width="38" alt="">XLA <b>PTIT</b></a>
    <nav>${menus.map(([key, img, text]) => `<a href="#${key}" ${route === key || (key === 'home' && route === 'chapter') ? 'aria-current="page"' : ''}>${icon(img)}<span>${text}</span>${key === 'saved' && saved.size ? `<small>${saved.size}</small>` : ''}</a>`).join('')}</nav>
    <div class="tools"><button class="search" data-act="find" aria-label="Tìm kiếm">${icon('search')}<span>Tìm kiếm</span><kbd>/</kbd></button>
    ${control(dark ? 'sun' : 'moon', dark ? 'Giao diện sáng' : 'Giao diện tối', 'data-act="theme"')}</div>`
  $('footer').innerHTML =
    `<span>XLA PTIT &nbsp; · &nbsp; Ôn thi Xử lý ảnh</span><span>${icon('circle-check', 16)} Đã ôn ${done.size}/50 câu trên thiết bị này</span>`
}
const art = (i) => `<img class="art" src="assets/art${i + 1}.svg" alt="">`
function home() {
  const last = done.size ? read('last', 1) : 1
  main.innerHTML = `<section class="hero">
    <div class="land"></div>
    <div class="heroText">
      <div class="eyebrow">${icon('graduation-cap', 21)} Ôn thi cuối kỳ</div>
      <h1>Xử lý ảnh số</h1>
      <div class="stats"><span>${icon('layers')} 8 chủ đề</span><i></i><span>${icon('book-open')} 50 câu hỏi</span><i></i><span>${icon('files')} 13 tài liệu</span></div>
      <div class="actions"><a class="btn primary" href="#chapter/${last}">${done.size ? 'Tiếp tục ôn tập' : 'Bắt đầu ôn tập'} ${icon('arrow-right')}</a><a class="btn secondary" href="#exam">${icon('shuffle')} Luyện đề</a></div>
    </div></section>
    <div class="sectionHead"><h2>Ôn tập theo chương</h2>
      <div class="switch">${control('layout-grid', 'Dạng lưới', 'data-mode="grid"', 'aria-pressed="' + (mode === 'grid') + '"')}${control('list', 'Dạng danh sách', 'data-mode="list"', 'aria-pressed="' + (mode === 'list') + '"')}</div></div>
    <section class="cards ${mode}">${chapters
      .map(([title, subtitle, list], i) => {
        const count = byChapter[i].filter((id) => done.has(id)).length
        return `<a href="#chapter/${i + 1}" class="card tone${i}">
        <div class="top">${art(i)}<span class="badge">${label(i)}</span></div>
        <div class="about"><h3>${title}</h3><p>${subtitle}</p></div>
        <div class="meta"><span>${icon('book-open', 17)}${byChapter[i].length} câu ${i ? 'hỏi' : 'liên quan'}</span><i></i><span>${count ? count + ' đã ôn' : list.length + ' nhóm'}</span>${icon('arrow-right', 20)}</div></a>`
      })
      .join('')}</section>`
}
const back = '<a class="back" href="#home">' + icon('arrow-left', 17) + ' Tổng quan</a>'
function refButtons(refs) {
  return refs
    .split(' ')
    .map((pair) => {
      const [d, range] = pair.split(':')
      return `<button data-doc="${d}" data-page="${parseInt(range)}">${icon('file-text', 16)} ${titleOf(d)} · tr. ${range.replace('-', '–')}</button>`
    })
    .join('')
}
function progress() {
  const keys = byChapter[chapter]
  return 'Đã ôn ' + keys.filter((k) => done.has(k)).length + '/' + keys.length + ' câu'
}
function chapterPage() {
  const [name, subtitle] = chapters[chapter]
  persist('last', chapter + 1)
  main.innerHTML =
    back +
    `<section class="chapterHead tone${chapter}">${art(chapter)}
    <div><strong class="badge">${label(chapter)}</strong><h1>${name}</h1></div>
    <select id="jump" aria-label="Chọn chương">${chapters.map(([t], i) => `<option value="${i + 1}" ${chapter === i ? 'selected' : ''}>${label(i)} · ${t}</option>`).join('')}</select></section>
    <div class="chapterLine"><span>${chapter === 0 ? 'Chương nhập môn dùng các câu liên quan ở những chương sau.' : chapter === 7 ? 'Theo chương 6 của bài giảng Đỗ Năng Toàn.' : subtitle}</span><b id="progress">${progress()}</b></div>
    ${groups
      .filter((g) => g.i === chapter)
      .map(
        (g) => `<article class="group"><h2>${g.name}</h2>
    <div class="tip">${icon('lightbulb', 21)}<div><p>${g.tip}</p><div class="refs">${refButtons(g.refs)}</div></div></div>
    ${g.items.map(row).join('')}</article>`,
      )
      .join('')}
    <div class="bottomNav">${chapter ? '<a class="btn" href="#chapter/' + chapter + '">' + icon('arrow-left') + ' Mục trước</a>' : ''}
    <a class="btn primary" href="${chapter < 7 ? '#chapter/' + (chapter + 2) : '#bank'}">${chapter < 7 ? 'Mục tiếp theo' : 'Ngân hàng câu hỏi'} ${icon('arrow-right')}</a></div>`
  $('#jump').onchange = (e) => (location.hash = 'chapter/' + e.target.value)
}
function mark(id, key) {
  const saving = key === 'save',
    yes = (saving ? saved : done).has(id)
  const desc = saving ? (yes ? 'Bỏ lưu' : 'Lưu câu') : yes ? 'Bỏ đánh dấu đã ôn' : 'Đánh dấu đã ôn'
  return control(
    saving ? 'bookmark' : 'circle-check',
    desc + ' ' + id,
    'data-' + key + '="' + id + '"',
    'aria-pressed="' + yes + '"',
  )
}
function row(id) {
  const q = bank[id],
    page = q.a[0],
    range = page + (ends[id] ? '–' + ends[id] : '')
  return `<div class="row" data-id="${id}">
    <button class="qtitle" data-q="${id}"><span class="code">Câu ${id}</span><span class="topic">${q.title}<small>${id[0]} điểm &nbsp; · &nbsp; Loại ${q.type}${id === '4.8' ? ' &nbsp; · &nbsp; Lời giải khác dữ liệu' : ''}</small></span></button>
    <div class="links"><button data-q="${id}" class="question">${icon('file-text', 16)} Đề tr. ${q.p}${id === '4.7' ? '–10' : ''}</button>
    <button data-q="${id}" data-tab="answer" class="answer" title="${titleOf(q.a[2] || 'giai')}">${icon('book-text', 16)} ${id === '4.8' ? 'Tham khảo' : 'Giải'} tr. ${range}</button></div>
    <div class="marks">${mark(id, 'save')}${mark(id, 'done')}</div></div>`
}
function bankPage() {
  const isSaved = route === 'saved'
  main.innerHTML =
    back +
    `<h1>${isSaved ? 'Câu hỏi đã lưu' : 'Ngân hàng câu hỏi'}</h1>
  <div class="filters"><label>${icon('search')}<input aria-label="Tìm câu hỏi" id="query" placeholder="Tìm mã câu, từ khóa…"></label>
  <select id="ch" aria-label="Chương"><option value="">Tất cả chương</option>${chapters.map(([title], i) => `<option value="${i}">${label(i)} · ${title}</option>`).join('')}</select>
  <select id="score" aria-label="Mức điểm"><option value="">Mọi mức điểm</option>${[1, 2, 3, 4].map((n) => `<option value="${n}">${n} điểm</option>`).join('')}</select>
  <select id="status" aria-label="Tiến độ"><option value="">Tiến độ</option><option value="0">Chưa ôn</option><option value="1">Đã ôn</option></select></div>
  <div class="chapterLine"><span id="counter" aria-live="polite"></span><button data-act="reset">Xóa bộ lọc</button></div><section id="results" class="group"></section>`
  $('.filters').oninput = filter
  filter()
}
function filter() {
  const ch = $('#ch').value,
    score = $('#score').value,
    status = $('#status').value
  const results = ids.filter(
    (id) =>
      (route !== 'saved' || saved.has(id)) &&
      (!ch || byChapter[ch].includes(id)) &&
      (!score || id[0] === score) &&
      (!status || Number(status) === Number(done.has(id))) &&
      match(id, $('#query').value),
  )
  $('#counter').textContent = results.length + ' câu hỏi'
  $('#results').innerHTML =
    results.map(row).join('') ||
    `<div class="empty">${route === 'saved' && !saved.size ? 'Bấm biểu tượng dấu trang cạnh câu hỏi để lưu vào đây.' : 'Không tìm thấy câu phù hợp.'} <a href="#bank">Xem ngân hàng câu hỏi</a></div>`
}
function documents() {
  main.innerHTML =
    back +
    `<h1>Tài liệu gốc</h1><p>Số trang được tính từ trang đầu tệp PDF, gồm cả bìa. Đề tự luận 2021 có thêm một trang bìa so với NHĐT.</p>
    ${['Ngân hàng và lời giải', 'Bài giảng và bài tập', 'Slide theo chương']
      .map(
        (name, i) => `<article class="group"><h2>${name}</h2>
    ${Object.keys(docs)
      .slice([0, 4, 6][i], [4, 6, 13][i])
      .map(
        (d) =>
          `<div class="docRow"><button data-doc="${d}" data-page="1">${icon('file-text', 23)}<span>${docs[d][2]}<small>${docs[d][0]} trang · ${['nhdt', 'c1', 'c2', 'c4', 'c5', 'c6', 'c7'].includes(d) ? 'XLA-PTIT-main' : 'xử lý ảnh số'}${d === 'c3' ? ' · Bản PDF xuất từ PowerPoint' : ''}</small></span></button><a class="btn" target="_blank" rel="noopener" href="assets/${d}.pdf">PDF ${icon('external-link', 16)}</a></div>`,
      )
      .join('')}</article>`,
      )
      .join('')}`
}
function makeExam() {
  const sample = (list) => list[Math.floor(Math.random() * list.length)]
  const available = (start) => ids.filter((id) => id[0] === String(start))
  const combos = []
  function build(list, used) {
    if (list.length === 4) {
      combos.push(list)
      return
    }
    for (const type of 'ABCD')
      if (!used.includes(type)) {
        const options = available(list.length + 1).filter((id) => bank[id].type === type)
        if (options.length) build([...list, options], used + type)
      }
  }
  build([], '')
  exam = sample(combos).map(sample)
  main.innerHTML =
    back +
    `<div class="sectionHead"><h1>Luyện đề</h1><button class="btn primary" data-act="shuffle">${icon('shuffle')} Đổi đề</button></div>
    <p>4 câu tự luận · 10 điểm · Đủ loại A, B, C, D theo ${refButtons('de:12')}</p>
    <article class="group">${exam.map(row).join('')}</article>`
}
function render() {
  if (viewer.open) viewer.close()
  if (finder.open) finder.close()
  const [key, num] = location.hash.slice(1).split('/')
  route = key || 'home'
  chapter = Number(num) - 1
  if (route === 'chapter' && !chapters[chapter]) route = 'home'
  const pages = {
    home,
    chapter: chapterPage,
    bank: bankPage,
    saved: bankPage,
    docs: documents,
    exam: makeExam,
  }
  if (!Object.hasOwn(pages, route)) route = 'home'
  header()
  pages[route]()
  document.title = (main.querySelector('h1')?.textContent || 'Xử lý ảnh') + ' · XLA PTIT'
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', render)
render()
