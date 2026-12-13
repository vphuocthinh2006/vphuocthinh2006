const github = 'https://github.com/vphuocthinh2006';
const aws = 'https://aws.amazon.com/certification';
const localized = {
  en: {
    work: 'Work', about: 'About', credentials: 'Credentials',
    study: 'Computer Science at UIT',
    focus: 'Project management · Product ownership',
    support: 'Business analysis · IT support',
    explore: 'Explore work', city: 'Ho Chi Minh City',
    cat: 'Meet the rooftop cat', pause: 'Pause animation', play: 'Play animation', close: 'Close',
    hint: 'Psst… try the arrow keys while a panel is open!',
    panels: {
      work: [
        ['Smart Resume Analyzer', 'At a Cursor Hackathon, two teammates and I built a tool that reviews a résumé, suggests improvements, and helps candidates find jobs that match their skills.', 'Explore the project', github + '/Smart-Resume-Analyzer'],
        ['VirFriendo · Pally', 'I focused on AWS infrastructure for an AI companion app. I set up workflows to build and publish container images to Amazon ECR and added a GitHub Container Registry option.', 'Review my pull request', github + '/VirFriendo/pull/1'],
        ['PlacAR', 'Will a sofa fit before you buy it? This project explores how to recommend furniture and preview a life-size model in a room using augmented reality.', 'See the project plan', github + '/PlacAR']
      ],
      about: [
        ['Hi, I’m Thịnh.', 'I study Computer Science at the University of Information Technology (UIT). I’m looking for internships in IT project coordination, product ownership, business analysis and IT support.'],
        ['How I work', 'I like asking users where they get stuck, turning their answers into requirements and checking what happens after release. On team projects I use Git, Linux, Docker and AI coding assistants.'],
        ['AWS FCAJ Bootcamp', 'Cloud Engineer Intern · April – July 2026. I learned cloud fundamentals and put them into practice on VirFriendo’s infrastructure.', 'View VirFriendo', github + '/VirFriendo']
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
    work: 'Dự án', about: 'Giới thiệu', credentials: 'Thành tích',
    study: 'Khoa học Máy tính tại UIT',
    focus: 'Quản lý dự án · Product Owner',
    support: 'Phân tích nghiệp vụ · Hỗ trợ CNTT',
    explore: 'Xem dự án', city: 'TP. Hồ Chí Minh',
    cat: 'Chào chú mèo trên mái nhà', pause: 'Tạm dừng hiệu ứng', play: 'Bật hiệu ứng', close: 'Đóng',
    hint: 'Meo! Khi mở một mục, thử phím mũi tên trái và phải nhé.',
    panels: {
      work: [
        ['Smart Resume Analyzer', 'Tại Cursor Hackathon, mình cùng hai đồng đội xây dựng công cụ phân tích CV, gợi ý cách cải thiện và giúp ứng viên tìm công việc phù hợp với kỹ năng.', 'Khám phá dự án', github + '/Smart-Resume-Analyzer'],
        ['VirFriendo · Pally', 'Mình phụ trách chính phần hạ tầng AWS cho ứng dụng trò chuyện với AI. Mình thiết lập quy trình đóng gói và đẩy image lên Amazon ECR, đồng thời bổ sung lựa chọn GitHub Container Registry.', 'Xem pull request của mình', github + '/VirFriendo/pull/1'],
        ['PlacAR', 'Chiếc sofa định mua có vừa phòng không? Dự án này tìm cách gợi ý nội thất và dùng thực tế tăng cường để xem mô hình đúng kích thước ngay trong phòng.', 'Xem mô tả dự án', github + '/PlacAR']
      ],
      about: [
        ['Chào bạn, mình là Thịnh.', 'Mình học Khoa học Máy tính tại Trường Đại học Công nghệ Thông tin (UIT). Mình đang tìm cơ hội thực tập về điều phối dự án CNTT, Product Owner, phân tích nghiệp vụ và hỗ trợ CNTT.'],
        ['Cách mình làm việc', 'Mình thích tìm hiểu người dùng đang vướng ở đâu, làm rõ yêu cầu và kiểm tra lại trải nghiệm sau khi phát hành. Trong dự án nhóm mình sử dụng Git, Linux, Docker và trợ lý lập trình AI.'],
        ['AWS FCAJ Bootcamp', 'Thực tập sinh Cloud Engineer · Tháng 4 – 7/2026. Mình học kiến thức nền tảng về điện toán đám mây và áp dụng vào hạ tầng VirFriendo.', 'Xem VirFriendo', github + '/VirFriendo']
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
const panels = ['work', 'about', 'credentials'];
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

function showPanel() {
  const name = location.hash.slice(1);
  if (!panels.includes(name)) {
    dialog.close();
    return;
  }
  const labels = localized[language];
  byId('panel-title').textContent = labels[name];
  const content = byId('content');
  content.replaceChildren();
  for (const [title, description, link, url] of labels.panels[name]) {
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
  dialog.scrollTop = 0;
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
  const index = panels.indexOf(location.hash.slice(1));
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
