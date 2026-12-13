const github = 'https://github.com/vphuocthinh2006';
const aws = 'https://aws.amazon.com/certification';
const localized = {
  en: {
    skills: 'Skills', skillTitle: 'Technical foundations', about: 'About', credentials: 'Credentials',
    study: 'Computer Science at UIT',
    focus: 'Project management · Product ownership',
    support: 'Business analysis · IT support',
    explore: 'View skills', city: 'Ho Chi Minh City',
    cat: 'Meet the rooftop cat', pause: 'Pause animation', play: 'Play animation', close: 'Close',
    hint: 'Psst… try the arrow keys while a panel is open!',
    panels: {
      about: [
        ['Hi, I’m Thịnh.', 'I study Computer Science at the University of Information Technology (UIT). I’m looking for internships in IT project coordination, product ownership, business analysis and IT support.'],
        ['How I work', 'I like asking users where they get stuck, turning their answers into requirements and checking what happens after release. On team projects I use Git, Linux, Docker and AI coding assistants.'],
        ['AWS FCAJ Bootcamp', 'Cloud Engineer Intern · April – July 2026. I learned to deploy containers on AWS, read service logs and check that a release was working.']
      ],
      credentials: [
        ['ICPC · Third Prize', 'Southern Vietnam regional programming competition.'],
        ['AWS Certified AI Practitioner', 'AIF · Foundational certification in AI and machine learning.', 'About the certification', aws + '/certified-ai-practitioner/'],
        ['AWS Certified Cloud Practitioner', 'CLF · Foundational certification in cloud concepts and AWS services.', 'About the certification', aws + '/certified-cloud-practitioner/'],
        ['English', 'IELTS 6.5'],
        ['GitHub achievements', 'Pull Shark (Bronze), Quickdraw, Pair Extraordinaire and YOLO.', 'View badges', github + '?tab=achievements']
      ]
    }
  },
  vi: {
    skills: 'Kỹ năng', skillTitle: 'Kỹ năng & công cụ', about: 'Giới thiệu', credentials: 'Thành tích',
    study: 'Khoa học Máy tính tại UIT',
    focus: 'Quản lý dự án · Product Owner',
    support: 'Phân tích nghiệp vụ · Hỗ trợ CNTT',
    explore: 'Xem kỹ năng', city: 'TP. Hồ Chí Minh',
    cat: 'Chào chú mèo trên mái nhà', pause: 'Tạm dừng hiệu ứng', play: 'Bật hiệu ứng', close: 'Đóng',
    hint: 'Meo! Khi mở một mục, thử phím mũi tên trái và phải nhé.',
    panels: {
      about: [
        ['Chào bạn, mình là Thịnh.', 'Mình học Khoa học Máy tính tại Trường Đại học Công nghệ Thông tin (UIT). Mình đang tìm cơ hội thực tập về điều phối dự án CNTT, Product Owner, phân tích nghiệp vụ và hỗ trợ CNTT.'],
        ['Cách mình làm việc', 'Mình thích tìm hiểu người dùng đang vướng ở đâu, làm rõ yêu cầu và kiểm tra lại trải nghiệm sau khi phát hành. Trong dự án nhóm mình sử dụng Git, Linux, Docker và trợ lý lập trình AI.'],
        ['AWS FCAJ Bootcamp', 'Thực tập sinh Cloud Engineer · Tháng 4 – 7/2026. Mình học cách triển khai container trên AWS, đọc log dịch vụ và kiểm tra hệ thống sau khi phát hành.']
      ],
      credentials: [
        ['ICPC · Giải Ba', 'Kỳ thi lập trình ICPC khu vực phía Nam.'],
        ['AWS Certified AI Practitioner', 'AIF · Kiến thức nền tảng về trí tuệ nhân tạo và học máy.', 'Thông tin chứng chỉ', aws + '/certified-ai-practitioner/'],
        ['AWS Certified Cloud Practitioner', 'CLF · Kiến thức nền tảng về điện toán đám mây và dịch vụ AWS.', 'Thông tin chứng chỉ', aws + '/certified-cloud-practitioner/'],
        ['Tiếng Anh', 'IELTS 6.5'],
        ['Thành tích GitHub', 'Pull Shark (Bronze), Quickdraw, Pair Extraordinaire và YOLO.', 'Xem huy hiệu', github + '?tab=achievements']
      ]
    }
  }
};

const byId = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const panels = ['skills', 'about', 'credentials'];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let language = 'en';
let paused = motionPreference.matches;

function syncMotion() {
  document.body.classList.toggle('paused', paused);
  byId('motion').setAttribute('aria-label', localized[language][paused ? 'play' : 'pause']);
}

function setLanguage(code) {
  language = code;
  const url = new URL(location.href);
  if (code === 'vi') url.searchParams.set('lang', code);
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  document.querySelector('.brand').href = url.pathname + url.search;
  document.documentElement.lang = code;
  const labels = localized[code];
  for (const element of document.querySelectorAll('[data-key]')) {
    element.textContent = labels[element.dataset.key];
  }
  for (const option of ['en', 'vi']) {
    byId(option).setAttribute('aria-pressed', option === language);
  }
  byId('close').setAttribute('aria-label', labels.close);
  byId('cat').setAttribute('aria-label', labels.cat);
  byId('speech').textContent = labels.hint;
  syncMotion();
}

const skills = [
  {
    id: 'planning', tools: ["Jira","Trello","GitHub Issues","Scrum"],
    en: ['Planning & delivery', 'I use Jira to organize the backlog, plan sprints and flag blocked tasks. In sprint reports I compare estimates with actual delivery and note what needs to change.'],
    vi: ['Lập kế hoạch & điều phối', 'Mình dùng Jira để sắp xếp backlog, lên kế hoạch sprint và đánh dấu việc đang bị vướng. Khi viết báo cáo sprint, mình đối chiếu ước tính với kết quả và ghi lại điểm cần điều chỉnh.']
  },
  {
    id: 'analysis', tools: ["Excel","SQL","MySQL","User stories"],
    en: ['Business analysis', 'I turn user feedback into stories and acceptance criteria. I use Excel to organize requirements and SQL to check whether the results match what users expect.'],
    vi: ['Phân tích nghiệp vụ', 'Mình chuyển phản hồi của người dùng thành user story và tiêu chí nghiệm thu. Mình dùng Excel để quản lý yêu cầu và SQL để đối chiếu dữ liệu với kết quả mong đợi.']
  },
  {
    id: 'support', tools: ["AWS","Linux","Docker","CloudWatch"],
    en: ['AWS & IT support', 'I check logs and run smoke tests to narrow down issues after a release. My AWS experience includes publishing images to Amazon ECR, running containers on ECS Fargate and monitoring services in CloudWatch.'],
    vi: ['AWS & hỗ trợ CNTT', 'Mình đọc log và chạy smoke test để khoanh vùng lỗi sau khi phát hành. Trên AWS, mình đã làm việc với Amazon ECR để lưu image, ECS Fargate để chạy container và CloudWatch để theo dõi dịch vụ.']
  },
  {
    id: 'code', tools: ["Python","C++","Git","GitHub Actions"],
    en: ['Code & data', 'I practice algorithms in C++ and Python, use GitKraken to review changes and GitHub Actions to automate builds. My data coursework includes NumPy, Matplotlib and scikit-learn.'],
    vi: ['Lập trình & dữ liệu', 'Mình luyện thuật toán bằng C++ và Python, xem thay đổi mã nguồn với GitKraken và dùng GitHub Actions để tự động hóa quá trình build. Mình cũng đã học cách xử lý dữ liệu với NumPy, Matplotlib và scikit-learn.']
  }
];

function renderSkills(content, selected) {
  for (const skill of skills) {
    const [title, description] = skill[language];
    const row = document.createElement('details');
    row.className = 'skill ' + skill.id;
    row.open = skill.id === selected;
    const summary = document.createElement('summary');
    const heading = document.createElement('strong');
    heading.textContent = title;
    const tools = document.createElement('span');
    tools.textContent = skill.tools.join(' · ');
    summary.append(heading, tools);
    const body = document.createElement('p');
    body.textContent = description;
    row.append(summary, body);
    content.append(row);
  }
}

function showPanel() {
  const [name, selected] = location.hash.slice(1).split('/');
  if (!panels.includes(name)) {
    dialog.close();
    return;
  }
  const labels = localized[language];
  byId('panel-title').textContent = name === 'skills' ? labels.skillTitle : labels[name];
  const content = byId('content');
  content.replaceChildren();
  if (name === 'skills') renderSkills(content, selected);
  for (const [title, description, link, url] of labels.panels[name] ?? []) {
    const item = document.createElement('article');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const body = document.createElement('p');
    body.textContent = description;
    item.append(heading, body);
    if (url) {
      const source = document.createElement('a');
      source.href = url;
      source.textContent = link + ' ↗';
      source.target = '_blank';
      source.rel = 'noopener';
      item.append(source);
    }
    content.append(item);
  }
  const next = panels[(panels.indexOf(name) + 1) % panels.length];
  byId('next').href = '#' + next;
  byId('next').textContent = labels[next] + ' →';
  toggleHint(false);
  if (!dialog.open) dialog.showModal();
  const expanded = content.querySelector('details[open]');
  dialog.scrollTop = expanded ? expanded.offsetTop - dialog.querySelector('.panel-head').offsetHeight : 0;
  byId('close').focus({preventScroll:true});
}

function closePanel() {
  history.replaceState(null, '', location.pathname + location.search);
  dialog.close();
}

function toggleHint(show) {
  byId('speech').hidden = !show;
  byId('cat').setAttribute('aria-expanded', show);
}

byId('cat').onclick = () => toggleHint(byId('speech').hidden);
byId('en').onclick = () => setLanguage('en');
byId('vi').onclick = () => setLanguage('vi');
byId('motion').onclick = () => {
  paused = !paused;
  syncMotion();
};
motionPreference.onchange = event => {
  paused = event.matches;
  syncMotion();
};
byId('close').onclick = closePanel;
dialog.oncancel = closePanel;
dialog.onclick = event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) closePanel();
};
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleHint(false);
  if (!dialog.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!offset) return;
  const index = panels.indexOf(location.hash.slice(1).split('/')[0]);
  location.hash = panels[(index + offset + panels.length) % panels.length];
});
window.addEventListener('hashchange', showPanel);

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh', hour:'2-digit', minute:'2-digit'
});
function updateTime() {
  byId('time').textContent = clock.format(new Date());
}
updateTime();
setInterval(updateTime, 10000);
for (let i = 0; i < 32; i++) {
  const point = document.createElement('i');
  point.style.left = ((i * 59 + 13) % 99) + '%';
  point.style.top = ((i * 19 + i * i * 3) % 42) + '%';
  point.style.animationDelay = (-i * 0.43) + 's';
  byId('stars').append(point);
}
setLanguage(new URLSearchParams(location.search).get('lang') === 'vi' ? 'vi' : 'en');
showPanel();
