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
        ['How I work', 'I write requirements and acceptance criteria, document technical decisions, and check the evidence before calling work done.'],
        ['First Cloud AI Journey (FCAJ) Workforce Bootcamp', 'Cloud Engineering Trainee · April – July 2026. I practiced deploying containers and checking service logs on AWS.']
      ],
      credentials: [
        ['ICPC · Third Prize', 'Southern Vietnam regional programming competition.'],
        ['AWS Certified AI Business Strategist', 'AIB · Evaluating AI investments and managing the risks of adoption.', 'About the certification', aws + '/certified-ai-business-strategist/'],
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
        ['Cách mình làm việc', 'Mình viết yêu cầu và tiêu chí nghiệm thu, ghi lại các quyết định kỹ thuật và kiểm tra bằng chứng trước khi chốt một đầu việc.'],
        ['First Cloud AI Journey (FCAJ) Workforce Bootcamp', 'Học viên Cloud Engineering · Tháng 4 – 7/2026. Mình thực hành triển khai container và kiểm tra log dịch vụ trên AWS.']
      ],
      credentials: [
        ['ICPC · Giải Ba', 'Kỳ thi lập trình ICPC khu vực phía Nam.'],
        ['AWS Certified AI Business Strategist', 'AIB · Đánh giá cơ hội đầu tư vào AI và quản lý rủi ro khi triển khai.', 'Thông tin chứng chỉ', aws + '/certified-ai-business-strategist/'],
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
    "id": "planning",
    "tools": [
      "GitHub Issues",
      "Scrum",
      "Jira (AI/MCP-assisted)"
    ],
    "en": [
      "Planning & delivery",
      "On XInsight, I helped plan milestones for a five-person Scrum team and tracked handoffs in GitHub Issues and pull requests. I used Jira on the project with AI/MCP assistance."
    ],
    "vi": [
      "Lập kế hoạch & điều phối",
      "Trong XInsight, mình cùng nhóm Scrum 5 người lên các mốc công việc và theo dõi bàn giao bằng GitHub Issues và pull request. Mình dùng Jira trong dự án với AI/MCP hỗ trợ."
    ]
  },
  {
    "id": "analysis",
    "tools": [
      "Microsoft Excel",
      "User stories",
      "Acceptance criteria"
    ],
    "en": [
      "Business analysis",
      "I use Excel to organize project work. On XInsight, I wrote five user stories with acceptance criteria, including how users review AI-proposed labels and how results link back to source feedback."
    ],
    "vi": [
      "Phân tích nghiệp vụ",
      "Mình dùng Excel để sắp xếp công việc dự án. Trong XInsight, mình viết 5 user story kèm tiêu chí nghiệm thu, gồm cách người dùng duyệt nhãn AI đề xuất và cách truy về phản hồi gốc."
    ]
  },
  {
    "id": "support",
    "tools": [
      "AWS EC2",
      "Linux",
      "Docker Compose"
    ],
    "en": [
      "Cloud & staging",
      "On XInsight, I worked on AWS staging and documented checks for service health, HTTPS access and a saved analysis session. I distinguished a failed health check from evidence that the app itself was down."
    ],
    "vi": [
      "Cloud & môi trường kiểm thử",
      "Trong XInsight, mình phụ trách phần môi trường kiểm thử trên AWS và ghi lại cách kiểm tra dịch vụ, truy cập HTTPS và mở lại một phiên phân tích đã lưu. Mình phân biệt lỗi ở bước kiểm tra với bằng chứng ứng dụng bị sập."
    ]
  },
  {
    "id": "code",
    "tools": [
      "Python",
      "C++",
      "Git",
      "AI coding agents"
    ],
    "en": [
      "Programming & AI-assisted work",
      "I use C++ and Python for coursework and practice. On XInsight, I scoped tasks and reviewed outputs while coding agents connected through MCP handled most implementation on my assigned tasks."
    ],
    "vi": [
      "Lập trình & làm việc với AI",
      "Mình dùng C++ và Python cho môn học và luyện tập. Trong XInsight, mình xác định phạm vi đầu việc và kiểm tra kết quả; agent kết nối qua MCP thực hiện phần lớn việc triển khai kỹ thuật trong các task mình phụ trách."
    ]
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
