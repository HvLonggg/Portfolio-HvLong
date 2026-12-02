// =====================================================================
//  Trợ lý Rồng — linh vật 3D của portfolio (Three.js, dựng thủ tục)
//  - Rồng chibi vàng trầm xen ngọc bích & đỏ son: vảy, sừng, râu nhiều đốt,
//    bờm, cánh màng, đuôi lửa, ngọc minh châu
//  - Mặc định đứng tại chỗ: thở, chớp mắt, nhìn theo chuột, thỉnh thoảng
//    lắc đầu, vẫy tay, vỗ cánh, quẫy đuôi, phun lửa, nói chuyện
//  - Giữ chuột trên rồng ~3 giây thì rồng mới bắt đầu đi dạo
//  - 23:00 – 06:00 (giờ máy người xem): rồng ngủ, bấm để đánh thức
//  - Khung chat đọc dữ liệu dự án thật của trang để trả lời
// =====================================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const EMAIL = 'hvlongg@gmail.com';
const PHONE = '0364 892 903';
const SLEEP_START = 23;
const SLEEP_END = 6;
const WAKE_DURATION = 3 * 60 * 1000;
const HOLD_TO_WALK = 3000;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang = () => (window.i18n?.language === 'en' ? 'en' : 'vi');
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Avatar dự phòng (SVG mặt rồng) khi không có WebGL
const FALLBACK_AVATAR = 'data:image/svg+xml,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<defs><radialGradient id="g" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#f3d38a"/><stop offset="1" stop-color="#b9822e"/></radialGradient></defs>
<path d="M18 16 L14 4 L24 13 Z M46 16 L50 4 L40 13 Z" fill="#fff1d2"/>
<ellipse cx="32" cy="32" rx="22" ry="19" fill="url(#g)"/>
<ellipse cx="32" cy="42" rx="13" ry="8" fill="#e9c07a"/>
<circle cx="23" cy="29" r="6" fill="#fff"/><circle cx="41" cy="29" r="6" fill="#fff"/>
<circle cx="24" cy="30" r="3.6" fill="#5a2a06"/><circle cx="40" cy="30" r="3.6" fill="#5a2a06"/>
<circle cx="25" cy="28.5" r="1.2" fill="#fff"/><circle cx="41" cy="28.5" r="1.2" fill="#fff"/>
<circle cx="28" cy="41" r="1.3" fill="#5a2a06"/><circle cx="36" cy="41" r="1.3" fill="#5a2a06"/>
<path d="M27 45 Q32 49 37 45" stroke="#5a2a06" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M20 40 Q8 42 4 34 M44 40 Q56 42 60 34" stroke="#d2452f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</svg>`);

// --------------------------------------------------------------------
// Nội dung song ngữ
// --------------------------------------------------------------------
const TEXT = {
    vi: {
        name: 'Trợ lý Rồng',
        online: 'Đang trực tuyến',
        sleeping: 'Đang ngủ · thức dậy lúc 6:00',
        ask: 'Hỏi Rồng',
        hover: ['Xin chào! Bạn khỏe không? 👋', 'Muốn hỏi gì nào? Tôi là Trợ lý Rồng 🐉 Bấm vào tôi nhé!'],
        hold: 'Giữ chuột thêm chút nữa là Rồng đi dạo nè… 🐾',
        walk: ['Đi dạo một vòng nào! 🐾', 'Theo Rồng đi tham quan nhé ✨'],
        idle: [
            'Long làm cả Full-stack lẫn AI đó, hỏi tôi nhé! 💡',
            'Bạn đã xem dự án SmartAttendanceAI chưa? 👀',
            'Cần liên hệ Long? Bấm vào tôi nha 📬',
            'Rồng đang canh ngọc minh châu đây 🔮',
            'Phù… nóng quá, phun tí lửa cho mát 🔥'
        ],
        fire: 'Rồng phun lửa nè! 🔥',
        sleepHover: 'Zzz… Rồng đang ngủ (23h – 6h) 😴 Bấm nhẹ để đánh thức nhé!',
        wake: 'Oáp… ai gọi Rồng đấy? 😪 Thôi được, hỏi gì nào?',
        greet: { morning: 'Chào buổi sáng! ☀️', afternoon: 'Chào buổi chiều! 🌤️', evening: 'Chào buổi tối! 🌙' },
        welcomeTail: 'Tôi là Trợ lý Rồng của Long 🐉',
        placeholder: 'Hỏi về dự án, kỹ năng, kinh nghiệm…',
        send: 'Gửi',
        close: 'Đóng',
        hide: 'Ẩn rồng',
        showPet: 'Hiện rồng',
        intro: 'Xin chào! Tôi là <b>Trợ lý Rồng</b> 🐉. Tôi đã đọc hết portfolio của Long — bạn có thể hỏi về <b>một dự án cụ thể</b>, <b>công nghệ</b>, <b>kinh nghiệm</b>, <b>học vấn</b> hay <b>cách liên hệ</b>.',
        chips: [
            ['projects', '🚀 Dự án nổi bật'],
            ['skills', '🧠 Kỹ năng'],
            ['experience', '💼 Kinh nghiệm'],
            ['contact', '📬 Liên hệ'],
            ['hire', '🤝 Hợp tác / Tuyển dụng'],
            ['who', '🐉 Bạn là ai?']
        ]
    },
    en: {
        name: 'Dragon Assistant',
        online: 'Online',
        sleeping: 'Sleeping · wakes up at 6:00',
        ask: 'Ask Dragon',
        hover: ['Hello there! How are you? 👋', 'What would you like to ask? I’m the Dragon Assistant 🐉 Click me!'],
        hold: 'Keep holding a bit longer and I’ll go for a walk… 🐾',
        walk: ['Let’s take a walk! 🐾', 'Follow me around the page ✨'],
        idle: [
            'Long does both Full-stack and AI — ask me! 💡',
            'Have you seen the SmartAttendanceAI project? 👀',
            'Want to contact Long? Click me 📬',
            'Guarding my magic pearl here 🔮',
            'Phew… a little fire to warm up 🔥'
        ],
        fire: 'Dragon fire! 🔥',
        sleepHover: 'Zzz… the dragon is sleeping (11pm – 6am) 😴 Click gently to wake it!',
        wake: 'Yawn… who woke the dragon? 😪 Alright, what do you need?',
        greet: { morning: 'Good morning! ☀️', afternoon: 'Good afternoon! 🌤️', evening: 'Good evening! 🌙' },
        welcomeTail: 'I’m Long’s Dragon Assistant 🐉',
        placeholder: 'Ask about projects, skills, experience…',
        send: 'Send',
        close: 'Close',
        hide: 'Hide dragon',
        showPet: 'Show dragon',
        intro: 'Hi! I’m the <b>Dragon Assistant</b> 🐉. I’ve read Long’s whole portfolio — ask me about <b>a specific project</b>, <b>technologies</b>, <b>experience</b>, <b>education</b> or <b>how to get in touch</b>.',
        chips: [
            ['projects', '🚀 Featured projects'],
            ['skills', '🧠 Skills'],
            ['experience', '💼 Experience'],
            ['contact', '📬 Contact'],
            ['hire', '🤝 Hire / Collaborate'],
            ['who', '🐉 Who are you?']
        ]
    }
};

// Câu trả lời chung theo ý định. actions: [label, type, value]
const ANSWERS = {
    greet: {
        vi: { text: 'Chào bạn! Rồng khỏe lắm, cảm ơn nha 😊 Bạn muốn xem <b>dự án</b>, <b>kỹ năng</b> hay <b>cách liên hệ</b> với Long?' },
        en: { text: 'Hi! The dragon is doing great, thanks 😊 Would you like to see <b>projects</b>, <b>skills</b> or <b>how to contact</b> Long?' }
    },
    who: {
        vi: { text: 'Tôi là <b>Trợ lý Rồng</b> — rồng vàng giữ ngọc minh châu, linh vật của trang này 🐉 Tôi trả lời câu hỏi về Long dựa trên chính nội dung portfolio. Giữ chuột lên tôi khoảng 3 giây là tôi đi dạo; từ <b>23h đến 6h</b> tôi đi ngủ.' },
        en: { text: 'I’m the <b>Dragon Assistant</b> — a golden dragon guarding a pearl, this site’s mascot 🐉 I answer questions about Long using the portfolio’s own content. Hold your mouse on me for ~3 seconds and I’ll go for a walk; from <b>11pm to 6am</b> I sleep.' }
    },
    projects: {
        vi: {
            text: 'Long có <b>6+ dự án ứng dụng</b>, nổi bật:<br>• <b>SmartAttendanceAI</b> — điểm danh bằng nhận diện khuôn mặt (YOLOv8 + FaceNet)<br>• <b>Bếp Việt</b> — gợi ý món & trợ lý nấu ăn AI dùng RAG<br>• <b>EduQuiz</b> — học flashcard, game ôn luyện, thi trắc nghiệm<br>Bạn hỏi tên một dự án là tôi kể chi tiết nhé!',
            actions: [['Xem tất cả dự án', 'tab', 'projects'], ['SmartAttendanceAI', 'modal', 'smartattendance'], ['Bếp Việt', 'modal', 'familymeal'], ['EduQuiz', 'modal', 'eduquiz']]
        },
        en: {
            text: 'Long has <b>6+ applied projects</b>, highlights:<br>• <b>SmartAttendanceAI</b> — face-recognition attendance (YOLOv8 + FaceNet)<br>• <b>Bếp Việt</b> — meal recommendations & RAG cooking assistant<br>• <b>EduQuiz</b> — flashcards, review games and quizzes<br>Ask me about any project by name for details!',
            actions: [['View all projects', 'tab', 'projects'], ['SmartAttendanceAI', 'modal', 'smartattendance'], ['Bếp Việt', 'modal', 'familymeal'], ['EduQuiz', 'modal', 'eduquiz']]
        }
    },
    ai: {
        vi: {
            text: 'Về AI, Long làm <b>Computer Vision</b> (YOLOv8, FaceNet, OpenCV, OCR), <b>RAG</b> cho trợ lý hội thoại, và tham gia chương trình <b>AI in Action – Vingroup</b> với dữ liệu xe tự hành ADAS của VinFast.',
            actions: [['SmartAttendanceAI', 'modal', 'smartattendance'], ['AI in Action', 'modal', 'vinai'], ['AI Vision OCR', 'modal', 'ai-vision']]
        },
        en: {
            text: 'On the AI side, Long works on <b>Computer Vision</b> (YOLOv8, FaceNet, OpenCV, OCR), <b>RAG</b> for conversational assistants, and the <b>AI in Action – Vingroup</b> program with VinFast ADAS autonomous-driving data.',
            actions: [['SmartAttendanceAI', 'modal', 'smartattendance'], ['AI in Action', 'modal', 'vinai'], ['AI Vision OCR', 'modal', 'ai-vision']]
        }
    },
    skills: {
        vi: {
            text: 'Kỹ năng chính:<br>• <b>Phần mềm:</b> Java, Spring Boot, Microservices, JavaScript, React, Next.js, NodeJS<br>• <b>AI:</b> Python, OpenCV, YOLO, FaceNet, OCR, OR-Tools<br>• <b>Công cụ:</b> Docker, GitHub, SQL Server, MySQL<br>Bạn có thể hỏi kiểu “Long có biết Docker không?”',
            actions: [['Xem bảng kỹ năng', 'tab', 'skills']]
        },
        en: {
            text: 'Core skills:<br>• <b>Software:</b> Java, Spring Boot, Microservices, JavaScript, React, Next.js, NodeJS<br>• <b>AI:</b> Python, OpenCV, YOLO, FaceNet, OCR, OR-Tools<br>• <b>Tools:</b> Docker, GitHub, SQL Server, MySQL<br>You can ask things like “Does Long know Docker?”',
            actions: [['View skills', 'tab', 'skills']]
        }
    },
    experience: {
        vi: {
            text: 'Kinh nghiệm:<br>• <b>10/2026 – nay:</b> AI in Action – Vingroup (VinUni, dự án ADAS VinFast)<br>• <b>04/2026 – nay:</b> Kỹ sư lập trình tại Orit — chuyển đổi số sản xuất, OR-Tools<br>• <b>06–12/2025:</b> Thực tập sinh & kỹ sư tại Du học Huy Hoàng',
            actions: [['Xem hành trình', 'tab', 'journey'], ['Orit', 'modal', 'orit'], ['AI in Action', 'modal', 'vinai']]
        },
        en: {
            text: 'Experience:<br>• <b>10/2026 – now:</b> AI in Action – Vingroup (VinUni, VinFast ADAS project)<br>• <b>04/2026 – now:</b> Software Engineer at Orit — manufacturing digitalization, OR-Tools<br>• <b>06–12/2025:</b> Intern & engineer at Huy Hoàng Overseas Study',
            actions: [['View journey', 'tab', 'journey'], ['Orit', 'modal', 'orit'], ['AI in Action', 'modal', 'vinai']]
        }
    },
    current: {
        vi: { text: 'Hiện tại Long là <b>Kỹ sư lập trình tại Orit</b> (từ 04/2026) và học viên chương trình <b>AI in Action – Vingroup</b> tại VinUniversity (từ 10/2026).', actions: [['Orit', 'modal', 'orit'], ['AI in Action', 'modal', 'vinai']] },
        en: { text: 'Right now Long is a <b>Software Engineer at Orit</b> (since 04/2026) and a trainee in the <b>AI in Action – Vingroup</b> program at VinUniversity (since 10/2026).', actions: [['Orit', 'modal', 'orit'], ['AI in Action', 'modal', 'vinai']] }
    },
    education: {
        vi: { text: 'Long học ngành <b>Công nghệ Thông tin</b> tại Đại học Công nghệ Đông Á (2022 – 08/2026), GPA 2.95/4.0, đạt giải ở các cuộc thi nghiên cứu khoa học như VietFuture, SV.Startup.', actions: [['Chi tiết', 'modal', 'eaut']] },
        en: { text: 'Long studied <b>Information Technology</b> at East Asia University of Technology (2022 – 08/2026), GPA 2.95/4.0, with awards in research competitions such as VietFuture and SV.Startup.', actions: [['Details', 'modal', 'eaut']] }
    },
    activities: {
        vi: { text: 'Ngoài code, Long tham gia Đại hội Đoàn toàn quốc, cuộc thi VietFuture, tình nguyện hội chợ xuân và học kỹ năng PCCC 🔥', actions: [['Xem hoạt động', 'scroll', '#featured-activities']] },
        en: { text: 'Beyond code, Long joined the National Youth Union Congress, the VietFuture competition, a spring-fair volunteer program and fire-safety training 🔥', actions: [['View activities', 'scroll', '#featured-activities']] }
    },
    contact: {
        vi: {
            text: `Bạn có thể liên hệ Long qua:<br>📧 <b>${EMAIL}</b><br>📞 <b>${PHONE}</b> (Zalo)<br>Hoặc gửi tin nhắn ngay bằng form liên hệ nhé!`,
            actions: [['Mở form liên hệ', 'scroll', '#contact'], ['Sao chép email', 'copy', EMAIL], ['LinkedIn', 'link', 'https://www.linkedin.com/in/hvlonggg/']]
        },
        en: {
            text: `You can reach Long via:<br>📧 <b>${EMAIL}</b><br>📞 <b>${PHONE}</b> (Zalo)<br>Or send a message right away using the contact form!`,
            actions: [['Open contact form', 'scroll', '#contact'], ['Copy email', 'copy', EMAIL], ['LinkedIn', 'link', 'https://www.linkedin.com/in/hvlonggg/']]
        }
    },
    hire: {
        vi: { text: 'Long đang <b>mở cho cơ hội hợp tác & việc làm</b> ở mảng Software Engineering và AI 🤝 Cách nhanh nhất là gửi email kèm mô tả công việc/dự án qua form liên hệ.', actions: [['Gửi tin nhắn', 'scroll', '#contact'], ['GitHub', 'link', 'https://github.com/HvLonggg']] },
        en: { text: 'Long is <b>open to collaboration & job opportunities</b> in Software Engineering and AI 🤝 The fastest way is an email with the role/project description via the contact form.', actions: [['Send a message', 'scroll', '#contact'], ['GitHub', 'link', 'https://github.com/HvLonggg']] }
    },
    location: {
        vi: { text: 'Long ở <b>Việt Nam</b> (múi giờ GMT+7) và có thể làm việc online với đối tác quốc tế 🌏' },
        en: { text: 'Long is based in <b>Vietnam</b> (GMT+7) and can work remotely with international partners 🌏' }
    },
    count: {
        vi: { text: 'Portfolio có <b>6+ dự án ứng dụng</b>: SmartAttendanceAI, Bếp Việt, EduQuiz, Snack Sales, Website Du học Huy Hoàng và AI Vision OCR.', actions: [['Xem dự án', 'tab', 'projects']] },
        en: { text: 'The portfolio has <b>6+ applied projects</b>: SmartAttendanceAI, Bếp Việt, EduQuiz, Snack Sales, Huy Hoàng study-abroad website and AI Vision OCR.', actions: [['View projects', 'tab', 'projects']] }
    },
    sleep: {
        vi: { text: 'Rồng ngủ từ <b>23h đến 6h</b> sáng theo giờ máy của bạn. Ban ngày thì luôn sẵn sàng! ⏰' },
        en: { text: 'The dragon sleeps from <b>11pm to 6am</b> on your local time. During the day it’s always ready! ⏰' }
    },
    fire: {
        vi: { text: 'Đây, Rồng phun lửa cho bạn xem nè! 🔥🔥' },
        en: { text: 'Here you go — dragon fire! 🔥🔥' }
    },
    thanks: {
        vi: { text: 'Không có gì đâu! Rồng luôn ở đây nếu bạn cần 💛' },
        en: { text: 'You’re welcome! The dragon is always here if you need it 💛' }
    },
    bye: {
        vi: { text: 'Tạm biệt nhé! Chúc bạn một ngày tuyệt vời 👋🐉' },
        en: { text: 'Goodbye! Have a wonderful day 👋🐉' }
    },
    fallback: {
        vi: { text: 'Hmm, Rồng chưa tìm thấy thông tin này trong portfolio 🤔 Bạn thử hỏi về <b>tên dự án</b> (vd. “Bếp Việt dùng công nghệ gì?”), <b>kỹ năng</b> (vd. “Long biết Docker không?”), <b>kinh nghiệm</b>, <b>học vấn</b> — hoặc gửi câu hỏi thẳng cho Long nhé!', actions: [['Gửi cho Long', 'scroll', '#contact']] },
        en: { text: 'Hmm, I couldn’t find that in the portfolio 🤔 Try asking about a <b>project name</b> (e.g. “What tech does Bếp Việt use?”), a <b>skill</b> (e.g. “Does Long know Docker?”), <b>experience</b> or <b>education</b> — or send your question straight to Long!', actions: [['Message Long', 'scroll', '#contact']] }
    }
};

const INTENTS = [
    ['thanks', /\b(cam on|thank|thanks|tks|thx)\b/],
    ['bye', /\b(tam biet|bye|goodbye|see you)\b/],
    ['fire', /(phun lua|breathe fire|fire breath|\bfire\b)/],
    ['who', /(ban la ai|may la ai|who are you|\brong\b|dragon|tro ly|assistant)/],
    ['sleep', /(\bngu\b|sleep|may gio|what time)/],
    ['count', /(bao nhieu du an|may du an|how many project)/],
    ['current', /(hien tai|hien dang|dang lam|currently|right now|now work)/],
    ['location', /(o dau|song o|dia chi|location|where .*(live|based)|based in|timezone|mui gio)/],
    ['hire', /(tuyen|hire|hiring|\bcv\b|resume|hop tac|collab|freelance|co hoi|opportunit|job offer|thue)/],
    ['contact', /(lien he|lien lac|contact|email|mail|dien thoai|\bsdt\b|phone|zalo|facebook|linkedin|github|\bgoi\b|call|reach)/],
    ['ai', /(\bai\b|tri tue nhan tao|machine learning|\bml\b|deep learning)/],
    ['projects', /(du an|project|san pham|portfolio|lam gi|da lam)/],
    ['skills', /(ky nang|skill|cong nghe|tech|stack|ngon ngu|language|framework|thanh thao)/],
    ['experience', /(kinh nghiem|lam viec|cong ty|experience|\bwork|cong viec|career)/],
    ['education', /(hoc van|truong|dai hoc|education|university|gpa|tot nghiep|degree|bang cap|hoc o)/],
    ['activities', /(hoat dong|activit|tinh nguyen|volunteer|cuoc thi|competition)/],
    ['greet', /(xin chao|\bchao\b|hello|\bhi\b|\bhey\b|khoe khong|how are you|\balo\b)/]
];

// Từ khóa nhận diện từng mục trong dữ liệu portfolio
const ITEM_ALIASES = {
    smartattendance: ['smartattendance', 'smart attendance', 'diem danh', 'attendance', 'khuon mat', 'face recognition', 'do an tot nghiep', 'thesis', 'dinh danh'],
    familymeal: ['bep viet', 'family meal', 'mon an', 'nau an', 'thuc don', 'bua com', 'meal', 'recipe', 'cooking'],
    eduquiz: ['eduquiz', 'edu quiz', 'flashcard', 'quiz', 'trac nghiem', 'on thi'],
    snack: ['snack', 'do an vat', 'ban do an', 'e-commerce', 'ecommerce', 'shop'],
    huyhoang: ['website du hoc', 'du hoc', 'dai loan', 'taiwan', 'study abroad'],
    'ai-vision': ['ocr', 'trich xuat', 'vision ocr', 'the sinh vien', 'card text'],
    intern_huyhoang: ['thuc tap huy hoang', 'intern huy hoang', 'huy hoang overseas', 'thuc tap'],
    orit: ['orit', 'nha may', 'san xuat', 'or-tools', 'ortools', 'or tools', 'dai viet', 'ninh binh', 'evn', 'fpt'],
    vinai: ['vingroup', 'vinfast', 'vinuni', 'adas', 'xe tu hanh', 'ai in action', 'autonomous'],
    eaut: ['dong a', 'eaut', 'east asia'],
    thpt: ['kim xuyen', 'thpt', 'cap 3', 'high school'],
    doanhoi: ['dai hoi doan', 'dai hoi', 'youth union', 'doan toan quoc'],
    pccc: ['pccc', 'phong chay', 'chua chay', 'fire prevention', 'cuu nan'],
    hoicho: ['hoi cho', 'chua dinh quan', 'spring fair', 'fair'],
    cuocthi: ['vietfuture', 'viet future', 'nghien cuu khoa hoc', 'research competition']
};

const SUBTOPICS = [
    ['link', /(github|source|ma nguon|\bcode\b|\blink\b|repo)/],
    ['tech', /(cong nghe|dung gi|lam bang|stack|\btech|built with|framework|ngon ngu)/],
    ['result', /(ket qua|hieu qua|result|do chinh xac|accuracy|thanh tich|dat duoc|outcome)/],
    ['features', /(tinh nang|chuc nang|feature|lam duoc gi|\bco gi\b|nhung gi)/]
];

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function collectSkills() {
    const set = new Map();
    document.querySelectorAll('.skill-box div').forEach((el) => {
        const name = el.textContent.trim();
        if (name) set.set(normalize(name), name);
    });
    const data = window.portfolioData || {};
    Object.values(data).forEach((item) => {
        if (item.category !== 'project') return;
        (item.tech || []).forEach((t) => set.set(normalize(t.split(' (')[0]), t.split(' (')[0]));
    });
    const extra = { 'spring': 'Spring Boot', 'react': 'ReactJS', 'next': 'Next.js', 'node': 'NodeJS', 'yolov8': 'YOLO', 'sql': 'SQL Server', 'postgres': 'PostgreSQL', 'typescript': 'TypeScript', 'nestjs': 'NestJS', 'fastapi': 'FastAPI', 'docker': 'Docker', 'git': 'GitHub', 'opencv': 'OpenCV' };
    Object.entries(extra).forEach(([k, v]) => set.set(k, v));
    return set;
}

// --------------------------------------------------------------------
// Bộ não chat: tìm mục cụ thể → kỹ năng → ý định chung
// --------------------------------------------------------------------
function createBrain() {
    let lastItem = null;
    let skills = null;

    function itemAnswer(key, sub) {
        const raw = window.portfolioData?.[key];
        if (!raw) return null;
        const item = window.i18n?.localizeItem(key, raw) || raw;
        const en = lang() === 'en';
        const title = `<b>${escapeHtml(item.title)}</b>`;
        const tech = (item.tech || []).map(escapeHtml);
        const features = (item.features || []).slice(0, 4).map(escapeHtml);
        let text;
        if (sub === 'tech') {
            text = item.category === 'project'
                ? `${title} ${en ? 'uses' : 'sử dụng'}: ${tech.join(', ')}.`
                : `${title}:<br>• ${tech.join('<br>• ')}`;
        } else if (sub === 'features') {
            text = `${en ? 'Highlights of' : 'Điểm nổi bật của'} ${title}:<br>• ${features.join('<br>• ')}`;
        } else if (sub === 'result') {
            text = `${en ? 'Result of' : 'Kết quả của'} ${title}: ${escapeHtml(item.result || '')}`;
        } else if (sub === 'link') {
            text = item.link
                ? `${en ? 'Source code of' : 'Mã nguồn của'} ${title} ${en ? 'is on GitHub' : 'có trên GitHub'} 👇`
                : `${title} ${en ? 'doesn’t have a public repository (internal/company project).' : 'chưa có repo công khai (dự án nội bộ/doanh nghiệp).'}`;
        } else {
            const desc = escapeHtml(String(item.desc || '').replace(/<[^>]+>/g, ''));
            const short = desc.length > 260 ? `${desc.slice(0, 257)}…` : desc;
            const techLine = item.category === 'project'
                ? `🛠 ${tech.slice(0, 6).join(', ')}`
                : tech.slice(0, 3).map((t) => `• ${t}`).join('<br>');
            text = `${title}<br>${short}<br><br>${techLine}${item.result ? `<br>🏆 ${escapeHtml(item.result)}` : ''}`;
        }
        const actions = [[en ? 'View details' : 'Xem chi tiết', 'modal', key]];
        if (item.link) actions.push(['GitHub', 'link', item.link]);
        return { text, actions };
    }

    function findItem(text) {
        let best = null;
        let bestScore = 0;
        Object.entries(ITEM_ALIASES).forEach(([key, aliases]) => {
            const score = aliases.reduce((sum, a) => sum + (text.includes(a) ? a.length : 0), 0);
            if (score > bestScore) { best = key; bestScore = score; }
        });
        return best;
    }

    function findSkill(text) {
        skills = skills || collectSkills();
        let hit = null;
        skills.forEach((label, norm) => {
            if (norm.length < 2) return;
            const re = new RegExp(`(^|[^a-z0-9])${norm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`);
            if (re.test(text) && (!hit || norm.length > hit.norm.length)) hit = { norm, label };
        });
        return hit;
    }

    function skillAnswer(skill) {
        const en = lang() === 'en';
        const data = window.portfolioData || {};
        const used = Object.entries(data).filter(([, it]) => (it.tech || []).some((t) => normalize(t).includes(skill.norm)));
        const names = used.map(([k, it]) => [(window.i18n?.localizeItem(k, it) || it).title.split(' – ')[0].split(' (')[0], k]).slice(0, 4);
        const text = en
            ? `Yes! <b>${escapeHtml(skill.label)}</b> is part of Long’s toolkit.${names.length ? `<br>Used in: ${names.map(([n]) => `<b>${escapeHtml(n)}</b>`).join(', ')}.` : ''}`
            : `Có chứ! <b>${escapeHtml(skill.label)}</b> nằm trong bộ kỹ năng của Long.${names.length ? `<br>Đã dùng trong: ${names.map(([n]) => `<b>${escapeHtml(n)}</b>`).join(', ')}.` : ''}`;
        const actions = names.map(([n, k]) => [n, 'modal', k]);
        actions.push([en ? 'All skills' : 'Bảng kỹ năng', 'tab', 'skills']);
        return { text, actions };
    }

    return function answer(input, forcedIntent) {
        if (forcedIntent) return { intent: forcedIntent, ...ANSWERS[forcedIntent][lang()] };
        const text = ` ${normalize(input).replace(/\s+/g, ' ')} `;
        const sub = SUBTOPICS.find(([, re]) => re.test(text))?.[0] || null;

        const item = findItem(text);
        if (item) {
            lastItem = item;
            return { intent: 'item', ...itemAnswer(item, sub) };
        }
        // Câu hỏi nối tiếp: "nó dùng công nghệ gì?" → dùng mục vừa nhắc
        if (sub && lastItem && /(\bno\b|du an nay|cai nay|it\b|this|that|\bdo\b)/.test(text)) {
            return { intent: 'item', ...itemAnswer(lastItem, sub) };
        }
        const skill = findSkill(text);
        const askingSkill = /(biet|know|dung duoc|lam duoc|co kinh nghiem|experience with|familiar|thanh thao|\bdung\b|use)/.test(text);
        if (skill && (askingSkill || text.trim().split(' ').length <= 3)) {
            return { intent: 'skill', ...skillAnswer(skill) };
        }
        const hit = INTENTS.find(([, re]) => re.test(text));
        if (hit) return { intent: hit[0], ...ANSWERS[hit[0]][lang()] };
        if (skill) return { intent: 'skill', ...skillAnswer(skill) };
        if (sub && lastItem) return { intent: 'item', ...itemAnswer(lastItem, sub) };
        return { intent: 'fallback', ...ANSWERS.fallback[lang()] };
    };
}

// --------------------------------------------------------------------
// Texture thủ tục
// --------------------------------------------------------------------
function makeScaleTextures() {
    const size = 256;
    const r = 16;
    const colorCanvas = document.createElement('canvas');
    const bumpCanvas = document.createElement('canvas');
    colorCanvas.width = colorCanvas.height = bumpCanvas.width = bumpCanvas.height = size;
    const c = colorCanvas.getContext('2d');
    const b = bumpCanvas.getContext('2d');
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, size, size);
    b.fillStyle = '#7a7a7a';
    b.fillRect(0, 0, size, size);
    for (let row = -1; row <= size / r + 1; row++) {
        const y = row * r;
        const offset = row % 2 ? r : 0;
        for (let col = -1; col <= size / (2 * r) + 1; col++) {
            const x = col * 2 * r + offset;
            // Xen kẽ vảy ánh đồng/ánh ngọc nhẹ cho màu sắc có chiều sâu
            const tint = (row * 7 + col * 3) % 9 === 0 ? ['#eafff6', '#d8f3e6', '#8fbfa6'] : ['#ffffff', '#f7efe0', '#cfae74'];
            for (const [ctx, inner, mid, edge] of [
                [c, ...tint],
                [b, '#ffffff', '#c4c4c4', '#4a4a4a']
            ]) {
                const g = ctx.createRadialGradient(x, y - r * 0.35, r * 0.1, x, y, r * 1.05);
                g.addColorStop(0, inner);
                g.addColorStop(0.65, mid);
                g.addColorStop(1, edge);
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }
    const map = new THREE.CanvasTexture(colorCanvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const bump = new THREE.CanvasTexture(bumpCanvas);
    [map, bump].forEach((t) => {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(11, 6);
        t.anisotropy = 4;
    });
    return { map, bump };
}

function makeBellyTexture() {
    const cv = document.createElement('canvas');
    cv.width = 64;
    cv.height = 256;
    const ctx = cv.getContext('2d');
    const bands = 9;
    for (let i = 0; i < bands; i++) {
        const y0 = (i / bands) * 256;
        const h = 256 / bands;
        const g = ctx.createLinearGradient(0, y0, 0, y0 + h);
        g.addColorStop(0, '#fff1c9');
        g.addColorStop(0.75, '#f6d68a');
        g.addColorStop(1, '#c98a1e');
        ctx.fillStyle = g;
        ctx.fillRect(0, y0, 64, h);
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

function makeIrisTexture() {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
    g.addColorStop(0, '#0b1730');
    g.addColorStop(0.32, '#1f5fd1');
    g.addColorStop(0.62, '#4cc3ff');
    g.addColorStop(0.82, '#f6c344');
    g.addColorStop(1, '#8a5a0c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(64 + Math.cos(a) * 18, 64 + Math.sin(a) * 18);
        ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
        ctx.stroke();
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

function makeWingTexture() {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const ctx = cv.getContext('2d');
    // UV của ShapeGeometry = toạ độ hình cánh (gốc ở 0,0) → gradient từ gốc ra mép
    const g = ctx.createRadialGradient(0, 256, 10, 0, 256, 300);
    g.addColorStop(0, '#1d4ed8');
    g.addColorStop(0.55, '#3b9bff');
    g.addColorStop(1, '#a5f3fc');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
        const a = 0.15 + (i / 8) * 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 256);
        ctx.quadraticCurveTo(Math.cos(a) * 120, 256 - Math.sin(a) * 160, Math.cos(a) * 260, 256 - Math.sin(a) * 240);
        ctx.stroke();
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

function makeRadialTexture(stops) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
}

// --------------------------------------------------------------------
// Dựng mô hình rồng
// --------------------------------------------------------------------
function buildDragon() {
    const scales = makeScaleTextures();
    const M = {
        gold: new THREE.MeshPhysicalMaterial({
            color: 0xe89a0c, metalness: 0.78, roughness: 0.27, map: scales.map,
            bumpMap: scales.bump, bumpScale: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.18,
            iridescence: 0.15, iridescenceIOR: 1.3
        }),
        goldSmooth: new THREE.MeshPhysicalMaterial({ color: 0xeea212, metalness: 0.8, roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.15 }),
        belly: new THREE.MeshPhysicalMaterial({ map: makeBellyTexture(), metalness: 0.1, roughness: 0.55, clearcoat: 0.3 }),
        ivory: new THREE.MeshPhysicalMaterial({ color: 0xf2e6cc, metalness: 0.05, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
        red: new THREE.MeshPhysicalMaterial({ color: 0x2f7bff, emissive: 0x0b2a6b, emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.3, clearcoat: 0.9 }),
        jade: new THREE.MeshPhysicalMaterial({
            color: 0x38b6ff, emissive: 0x0a3d70, emissiveIntensity: 0.3, metalness: 0.25, roughness: 0.3,
            side: THREE.DoubleSide, clearcoat: 0.8, sheen: 0.6, sheenColor: new THREE.Color(0xbff3ff)
        }),
        wing: new THREE.MeshPhysicalMaterial({
            map: makeWingTexture(), emissive: 0x0b3a80, emissiveIntensity: 0.25, metalness: 0.1, roughness: 0.35,
            side: THREE.DoubleSide, transparent: true, opacity: 0.92, clearcoat: 0.6, sheen: 0.8, sheenColor: new THREE.Color(0xd6f6ff)
        }),
        whisker: new THREE.MeshPhysicalMaterial({ color: 0x7dd8ff, emissive: 0x1a6fb5, emissiveIntensity: 0.4, metalness: 0.2, roughness: 0.3, clearcoat: 1 }),
        iceTip: new THREE.MeshPhysicalMaterial({ color: 0xbfe9ff, emissive: 0x2a7fd4, emissiveIntensity: 0.35, metalness: 0.1, roughness: 0.15, clearcoat: 1 }),
        flame: new THREE.MeshPhysicalMaterial({ color: 0x5cc8ff, emissive: 0x1d6fe0, emissiveIntensity: 0.8, metalness: 0.1, roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.95 }),
        white: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 }),
        iris: new THREE.MeshPhysicalMaterial({ map: makeIrisTexture(), emissive: 0x0d3a7a, emissiveIntensity: 0.25, roughness: 0.15, clearcoat: 1 }),
        pupil: new THREE.MeshPhysicalMaterial({ color: 0x0a0604, roughness: 0.1, clearcoat: 1 }),
        shine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
        dark: new THREE.MeshStandardMaterial({ color: 0x3a1206, roughness: 0.6 }),
        tongue: new THREE.MeshStandardMaterial({ color: 0xd9545c, roughness: 0.5 }),
        blush: new THREE.MeshBasicMaterial({ color: 0xff7a90, transparent: true, opacity: 0.3, depthWrite: false }),
        pearl: new THREE.MeshPhysicalMaterial({
            color: 0xa8e9ff, emissive: 0x1aa6e8, emissiveIntensity: 0.5, metalness: 0, roughness: 0.05,
            clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, transparent: true, opacity: 0.95
        })
    };

    const sphere = (r, mat, w = 40, h = 28) => new THREE.Mesh(new THREE.SphereGeometry(r, w, h), mat);
    const spikeGeo = new THREE.ConeGeometry(1, 1, 14);
    const up = new THREE.Vector3(0, 1, 0);
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);

    // --- Thân ---
    const torso = sphere(0.55, M.gold, 56, 40);
    torso.scale.set(1, 1.08, 0.95);
    torso.position.set(0, 0.74, 0);
    body.add(torso);
    const belly = sphere(0.45, M.belly, 48, 32);
    belly.scale.set(0.92, 1.1, 0.62);
    belly.position.set(0, 0.7, 0.24);
    body.add(belly);

    for (let i = 0; i < 6; i++) {
        const a = 0.35 + i * 0.22;
        const n = new THREE.Vector3(0, Math.cos(a) * 1.08, -Math.sin(a) * 0.95).normalize();
        const spike = new THREE.Mesh(spikeGeo, i % 2 ? M.red : M.jade);
        const s = 0.09 - i * 0.007;
        spike.scale.set(s * 0.75, s * 1.9, s * 0.45);
        spike.position.set(0, 0.74 + Math.cos(a) * 0.59, -Math.sin(a) * 0.52);
        spike.quaternion.setFromUnitVectors(up, n);
        body.add(spike);
    }

    // --- Ngọc minh châu (lơ lửng trước ngực) ---
    const pearlGroup = new THREE.Group();
    pearlGroup.position.set(0, 0.8, 0.62);
    const pearl = sphere(0.12, M.pearl, 40, 28);
    pearlGroup.add(pearl);
    const pearlLight = new THREE.PointLight(0x7fdcff, 1.1, 1.6, 2);
    pearlGroup.add(pearlLight);
    const pearlHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.15, 0.19, 48),
        new THREE.MeshBasicMaterial({ color: 0x9be8ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })
    );
    pearlGroup.add(pearlHalo);
    const motes = [];
    const moteMat = new THREE.SpriteMaterial({ map: makeRadialTexture([[0, 'rgba(220,245,255,1)'], [0.4, 'rgba(120,200,255,0.6)'], [1, 'rgba(60,140,255,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    for (let k = 0; k < 10; k++) {
        const m = new THREE.Sprite(moteMat);
        m.scale.setScalar(0.035 + Math.random() * 0.03);
        m.userData = { r: 0.17 + Math.random() * 0.08, sp: 0.8 + Math.random() * 1.4, ph: Math.random() * Math.PI * 2, y: (Math.random() - 0.5) * 0.2 };
        pearlGroup.add(m);
        motes.push(m);
    }
    body.add(pearlGroup);

    // --- Tay: vai → cánh tay → bàn tay có ngón ---
    const arms = [];
    for (const side of [-1, 1]) {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.42, 0.95, 0.18);
        const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.18, 8, 16), M.gold);
        upper.position.set(side * 0.04, -0.12, 0.04);
        upper.rotation.set(-0.6, 0, side * 0.35);
        shoulder.add(upper);
        const elbowSpike = new THREE.Mesh(spikeGeo, M.jade);
        elbowSpike.scale.set(0.03, 0.08, 0.02);
        elbowSpike.position.set(side * 0.1, -0.14, -0.04);
        elbowSpike.rotation.set(-2.2, 0, -side * 0.8);
        shoulder.add(elbowSpike);
        const hand = new THREE.Group();
        hand.position.set(side * 0.06, -0.24, 0.14);
        const paw = sphere(0.085, M.goldSmooth);
        paw.scale.set(1, 0.85, 1.1);
        hand.add(paw);
        const fingers = [];
        for (let k = -1; k <= 1; k++) {
            const f = new THREE.Group();
            f.position.set(k * 0.04, -0.01, 0.07);
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.065, 10), M.ivory);
            claw.rotation.x = Math.PI / 2;
            claw.position.z = 0.025;
            f.add(claw);
            hand.add(f);
            fingers.push(f);
        }
        shoulder.add(hand);
        body.add(shoulder);
        arms.push({ shoulder, hand, fingers, side });
    }

    // --- Chân: hông → bàn chân → ngón ---
    const legs = [];
    for (const side of [-1, 1]) {
        const hip = new THREE.Group();
        hip.position.set(side * 0.3, 0.44, 0.02);
        const thigh = sphere(0.21, M.gold);
        thigh.scale.set(1, 1.15, 1.1);
        thigh.position.set(0, -0.1, 0);
        hip.add(thigh);
        const foot = new THREE.Group();
        foot.position.set(0.02 * side, -0.36, 0.1);
        const footMesh = sphere(0.16, M.goldSmooth);
        footMesh.scale.set(1, 0.55, 1.35);
        foot.add(footMesh);
        const toes = [];
        for (let k = -1; k <= 1; k++) {
            const toe = new THREE.Group();
            toe.position.set(k * 0.075, -0.02, 0.17);
            toe.rotation.y = k * 0.25;
            const knuckle = sphere(0.045, M.goldSmooth, 16, 12);
            knuckle.scale.set(1, 0.8, 1.2);
            toe.add(knuckle);
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 10), M.ivory);
            claw.position.set(0, -0.01, 0.06);
            claw.rotation.x = Math.PI / 2 + 0.2;
            toe.add(claw);
            foot.add(toe);
            toes.push(toe);
        }
        hip.add(foot);
        body.add(hip);
        legs.push({ hip, foot, toes, side });
    }

    // --- Đuôi ---
    const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.45, -0.38),
        new THREE.Vector3(0, 0.28, -0.75),
        new THREE.Vector3(0.18, 0.26, -1.05),
        new THREE.Vector3(0.38, 0.42, -1.22),
        new THREE.Vector3(0.46, 0.66, -1.24)
    ]);
    const tailSegs = [];
    const TAIL_N = 14;
    for (let i = 0; i < TAIL_N; i++) {
        const t = i / (TAIL_N - 1);
        const seg = sphere(THREE.MathUtils.lerp(0.21, 0.055, t), M.gold, 28, 20);
        seg.userData.base = tailCurve.getPoint(t);
        seg.userData.t = t;
        body.add(seg);
        tailSegs.push(seg);
        if (i % 3 === 1 && i < TAIL_N - 2) {
            const spike = new THREE.Mesh(spikeGeo, i % 2 ? M.jade : M.red);
            const s = THREE.MathUtils.lerp(0.075, 0.04, t);
            spike.scale.set(s * 0.7, s * 1.8, s * 0.4);
            spike.position.y = THREE.MathUtils.lerp(0.21, 0.055, t) * 0.85;
            spike.rotation.x = -0.5;
            seg.add(spike);
        }
    }
    const flameShape = new THREE.Shape();
    flameShape.moveTo(0, 0);
    flameShape.bezierCurveTo(0.16, 0.08, 0.2, 0.22, 0.08, 0.36);
    flameShape.bezierCurveTo(0.1, 0.24, 0.04, 0.2, 0.02, 0.18);
    flameShape.bezierCurveTo(0.03, 0.3, -0.02, 0.4, -0.1, 0.46);
    flameShape.bezierCurveTo(-0.04, 0.3, -0.18, 0.2, -0.12, 0.08);
    flameShape.bezierCurveTo(-0.08, 0.03, -0.04, 0.01, 0, 0);
    const tailTip = new THREE.Mesh(
        new THREE.ExtrudeGeometry(flameShape, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 3, curveSegments: 20 }),
        M.flame
    );
    tailTip.geometry.center();
    tailTip.scale.setScalar(1.15);
    tailTip.rotation.y = Math.PI / 2;
    body.add(tailTip);

    // --- Cánh (màng ngọc bích, xương vàng) ---
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(0.15, 0.32, 0.5, 0.6, 0.86, 0.64);
    wingShape.quadraticCurveTo(0.7, 0.48, 0.74, 0.32);
    wingShape.quadraticCurveTo(0.58, 0.28, 0.54, 0.12);
    wingShape.quadraticCurveTo(0.38, 0.1, 0.32, -0.06);
    wingShape.quadraticCurveTo(0.16, -0.02, 0, 0);
    const wingGeo = new THREE.ShapeGeometry(wingShape, 24);
    const boneCurves = [
        new THREE.CubicBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.15, 0.32, 0), new THREE.Vector3(0.5, 0.6, 0), new THREE.Vector3(0.86, 0.64, 0)),
        new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.05, 0.08, 0), new THREE.Vector3(0.45, 0.42, 0), new THREE.Vector3(0.74, 0.32, 0)),
        new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.05, 0.05, 0), new THREE.Vector3(0.35, 0.25, 0), new THREE.Vector3(0.54, 0.12, 0)),
        new THREE.QuadraticBezierCurve3(new THREE.Vector3(0.04, 0.02, 0), new THREE.Vector3(0.2, 0.06, 0), new THREE.Vector3(0.32, -0.06, 0))
    ];
    const wings = [];
    for (const side of [-1, 1]) {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.24, 1.05, -0.36);
        const wing = new THREE.Group();
        wing.add(new THREE.Mesh(wingGeo, M.wing));
        boneCurves.forEach((curve, i) => {
            wing.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, i === 0 ? 0.026 : 0.014, 8, false), M.goldSmooth));
        });
        const knuckle = sphere(0.04, M.red, 16, 12);
        knuckle.position.set(0.86, 0.64, 0);
        wing.add(knuckle);
        wing.scale.set(side * 0.95, 0.95, 0.95);
        pivot.add(wing);
        body.add(pivot);
        wings.push({ pivot, side });
    }

    // --- Đầu ---
    const neck = new THREE.Group();
    neck.position.set(0, 1.28, 0.04);
    body.add(neck);
    const head = new THREE.Group();
    head.position.set(0, 0.34, 0.02);
    head.scale.setScalar(1.14);
    neck.add(head);

    const skull = sphere(0.5, M.gold, 56, 40);
    skull.scale.set(1.06, 0.92, 0.95);
    head.add(skull);
    const snout = sphere(0.3, M.gold, 48, 32);
    snout.scale.set(1.08, 0.74, 0.92);
    snout.position.set(0, -0.13, 0.36);
    head.add(snout);

    // Hàm dưới mở được (nói / phun lửa)
    const jaw = new THREE.Group();
    jaw.position.set(0, -0.2, 0.2);
    const chin = sphere(0.22, M.belly, 32, 24);
    chin.scale.set(1.1, 0.48, 0.95);
    chin.position.set(0, -0.05, 0.16);
    jaw.add(chin);
    const tongue = sphere(0.09, M.tongue, 20, 14);
    tongue.scale.set(1, 0.3, 1.2);
    tongue.position.set(0, 0.0, 0.22);
    jaw.add(tongue);
    // Chòm râu cằm
    for (let k = -1; k <= 1; k++) {
        const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.13, 8), M.red);
        tuft.position.set(k * 0.045, -0.13, 0.2);
        tuft.rotation.set(Math.PI + 0.35, 0, k * 0.25);
        jaw.add(tuft);
    }
    head.add(jaw);

    const mouthInside = sphere(0.13, M.dark, 24, 16);
    mouthInside.scale.set(1.2, 0.35, 0.6);
    mouthInside.position.set(0, -0.2, 0.46);
    head.add(mouthInside);

    for (const side of [-1, 1]) {
        const nostril = sphere(0.032, M.dark, 16, 12);
        nostril.scale.set(1, 0.7, 0.6);
        nostril.position.set(side * 0.1, -0.06, 0.63);
        head.add(nostril);
        const blush = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), M.blush);
        blush.position.set(side * 0.33, -0.12, 0.36);
        blush.rotation.y = side * 0.75;
        head.add(blush);
        const fang = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.05, 8), M.ivory);
        fang.position.set(side * 0.07, -0.21, 0.58);
        fang.rotation.x = Math.PI;
        head.add(fang);
    }

    // Mắt + mí
    const eyes = [];
    for (const side of [-1, 1]) {
        const eye = new THREE.Group();
        eye.position.set(side * 0.2, 0.05, 0.36);
        eye.rotation.y = side * 0.32;
        const sclera = sphere(0.135, M.white, 32, 24);
        sclera.scale.z = 0.62;
        eye.add(sclera);
        const iris = sphere(0.1, M.iris, 32, 24);
        iris.scale.z = 0.5;
        iris.position.z = 0.05;
        eye.add(iris);
        const pupil = sphere(0.064, M.pupil, 24, 18);
        pupil.scale.z = 0.45;
        pupil.position.z = 0.075;
        eye.add(pupil);
        const glint = sphere(0.028, M.shine, 12, 10);
        glint.position.set(0.035, 0.04, 0.115);
        eye.add(glint);
        const glint2 = sphere(0.013, M.shine, 10, 8);
        glint2.position.set(-0.035, -0.03, 0.115);
        eye.add(glint2);
        const lid = new THREE.Mesh(new THREE.SphereGeometry(0.142, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.goldSmooth);
        lid.scale.z = 0.66;
        lid.rotation.x = -0.35;
        eye.add(lid);
        const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.12, 6, 12), M.red);
        brow.position.set(side * 0.01, 0.16, 0.04);
        brow.rotation.z = Math.PI / 2 + side * 0.25;
        eye.add(brow);
        head.add(eye);
        eyes.push({ eye, lid, iris, pupil, glint, glint2 });
    }

    // Sừng nhiều đốt
    const makeHorn = (side) => {
        const base = new THREE.Group();
        base.position.set(side * 0.24, 0.34, -0.12);
        base.rotation.set(-0.35, 0, -side * 0.38);
        let parent = base;
        const segs = 5;
        for (let i = 0; i < segs; i++) {
            const rb = 0.075 * (1 - i / segs) + 0.01;
            const rt = 0.075 * (1 - (i + 1) / segs) + 0.004;
            const h = 0.1;
            const seg = new THREE.Group();
            if (i > 0) seg.position.y = h;
            seg.rotation.x = i === 0 ? 0 : -0.3;
            const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 14), i >= 3 ? M.iceTip : M.ivory);
            mesh.position.y = h / 2;
            seg.add(mesh);
            if (i < 3) {
                const ring = new THREE.Mesh(new THREE.TorusGeometry(rb * 0.98, 0.006, 6, 18), M.goldSmooth);
                ring.rotation.x = Math.PI / 2;
                seg.add(ring);
            }
            parent.add(seg);
            parent = seg;
        }
        return base;
    };
    head.add(makeHorn(-1), makeHorn(1));

    for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 18), M.jade);
        ear.scale.z = 0.35;
        ear.position.set(side * 0.46, 0.08, -0.08);
        ear.rotation.set(0, side * 0.4, -side * 1.15);
        head.add(ear);
    }

    // Vây má xanh
    for (const side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
            const fin = new THREE.Mesh(spikeGeo, M.jade);
            fin.scale.set(0.035, 0.12 - k * 0.025, 0.012);
            fin.position.set(side * (0.47 + k * 0.02), -0.12 - k * 0.06, 0.12 - k * 0.04);
            fin.rotation.set(0, 0, -side * (1.9 + k * 0.25));
            head.add(fin);
        }
    }
    // Bờm sau gáy xoè hình quạt
    const mane = new THREE.Group();
    for (let k = -2; k <= 2; k++) {
        const tuft = new THREE.Mesh(spikeGeo, k % 2 ? M.red : M.jade);
        tuft.scale.set(0.05, 0.26 - Math.abs(k) * 0.03, 0.018);
        tuft.position.set(k * 0.1, 0.02, -0.42);
        tuft.rotation.set(-1.9, k * 0.12, k * 0.32);
        mane.add(tuft);
    }
    head.add(mane);

    const crest = new THREE.Group();
    for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(spikeGeo, i % 2 ? M.jade : M.red);
        const s = 0.11 - i * 0.015;
        fin.scale.set(s * 0.8, s * 2.2, s * 0.35);
        const a = 0.15 + i * 0.32;
        fin.position.set(0, Math.cos(a) * 0.46, -Math.sin(a) * 0.46 - 0.02);
        fin.rotation.x = -a - 0.35;
        crest.add(fin);
    }
    head.add(crest);

    // Râu rồng nhiều đốt — mỗi đốt xoay lệch pha tạo chuyển động mềm mại
    const whiskers = [];
    for (const side of [-1, 1]) {
        const base = new THREE.Group();
        base.position.set(side * 0.2, -0.1, 0.56);
        base.rotation.set(0.25, side * -0.4, side * -1.3);
        head.add(base);
        const segs = [];
        let parent = base;
        const N = 9;
        for (let i = 0; i < N; i++) {
            const len = 0.085;
            const r0 = THREE.MathUtils.lerp(0.016, 0.005, i / N);
            const r1 = THREE.MathUtils.lerp(0.016, 0.005, (i + 1) / N);
            const seg = new THREE.Group();
            if (i > 0) seg.position.y = len;
            const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 8), M.whisker);
            mesh.position.y = len / 2;
            seg.add(mesh);
            parent.add(seg);
            parent = seg;
            segs.push(seg);
        }
        whiskers.push({ base, segs, side });
    }

    // Bóng đổ
    const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.8, 1.8),
        new THREE.MeshBasicMaterial({ map: makeRadialTexture([[0, 'rgba(0,0,0,0.5)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.005;
    root.add(shadow);

    return { root, body, torso, head, neck, jaw, mouthInside, eyes, arms, legs, wings, tailSegs, tailTip, pearlGroup, pearl, pearlHalo, pearlLight, motes, whiskers, crest, mane, shadow };
}

// --------------------------------------------------------------------
// Hệ hạt lửa
// --------------------------------------------------------------------
function createFire(scene) {
    const tex = makeRadialTexture([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(210,240,255,0.9)'], [0.6, 'rgba(80,170,255,0.4)'], [1, 'rgba(30,90,255,0)']]);
    const pool = [];
    for (let i = 0; i < 80; i++) {
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
        const s = new THREE.Sprite(mat);
        s.visible = false;
        s.userData = { life: 0, max: 1, vel: new THREE.Vector3() };
        scene.add(s);
        pool.push(s);
    }
    const light = new THREE.PointLight(0x4fb6ff, 0, 3, 2);
    scene.add(light);
    const cStart = new THREE.Color(0xeafaff);
    const cMid = new THREE.Color(0x4fb6ff);
    const cEnd = new THREE.Color(0x2a3fd6);
    let cursor = 0;

    return {
        emit(origin, dir, count) {
            for (let i = 0; i < count; i++) {
                const s = pool[cursor];
                cursor = (cursor + 1) % pool.length;
                s.visible = true;
                s.position.copy(origin);
                s.userData.life = 0;
                s.userData.max = 0.45 + Math.random() * 0.35;
                s.userData.vel.copy(dir).multiplyScalar(2.2 + Math.random() * 1.2)
                    .add(new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.2) * 0.5, (Math.random() - 0.5) * 0.5));
            }
            light.position.copy(origin);
        },
        update(dt, active) {
            light.intensity = THREE.MathUtils.lerp(light.intensity, active ? 2.2 + Math.random() * 1.2 : 0, 0.3);
            pool.forEach((s) => {
                if (!s.visible) return;
                const d = s.userData;
                d.life += dt;
                const t = d.life / d.max;
                if (t >= 1) { s.visible = false; return; }
                s.position.addScaledVector(d.vel, dt);
                d.vel.y += dt * 0.9;               // lửa bốc lên
                d.vel.multiplyScalar(1 - dt * 1.2);
                s.scale.setScalar(0.08 + t * 0.5);
                s.material.color.copy(t < 0.4 ? cStart.clone().lerp(cMid, t / 0.4) : cMid.clone().lerp(cEnd, (t - 0.4) / 0.6));
                s.material.opacity = (1 - t) * 0.9;
            });
        }
    };
}

// --------------------------------------------------------------------
// Giao diện HTML
// --------------------------------------------------------------------
function createUI() {
    const pet = document.createElement('div');
    pet.className = 'dragon-pet';
    pet.id = 'dragonPet';
    pet.innerHTML = `
        <div class="dragon-bubble" aria-live="polite"><span class="dragon-bubble-text"></span></div>
        <div class="dragon-zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></div>
        <div class="dragon-sparkles" aria-hidden="true"></div>
        <canvas class="dragon-canvas" aria-hidden="true"></canvas>
        <div class="dragon-hit" tabindex="0" role="button"><svg class="dragon-hold" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/></svg></div>`;
    document.body.appendChild(pet);


    const chat = document.createElement('section');
    chat.className = 'dragon-chat';
    chat.id = 'dragonChat';
    chat.setAttribute('role', 'dialog');
    chat.setAttribute('aria-hidden', 'true');
    chat.innerHTML = `
        <header class="dc-header">
            <div class="dc-avatar"><img class="dragon-avatar" alt=""></div>
            <div class="dc-meta">
                <strong class="dc-name"></strong>
                <span class="dc-status"><i></i><span class="dc-status-text"></span></span>
            </div>
            <button type="button" class="dc-icon-btn dc-close"><i class="fas fa-xmark"></i></button>
        </header>
        <div class="dc-body" role="log" aria-live="polite"></div>
        <div class="dc-chips"></div>
        <form class="dc-input" autocomplete="off">
            <input type="text" maxlength="200" />
            <button type="submit"><i class="fas fa-paper-plane"></i></button>
        </form>`;
    document.body.appendChild(chat);

    return {
        pet, chat,
        canvas: pet.querySelector('canvas'),
        hit: pet.querySelector('.dragon-hit'),
        bubble: pet.querySelector('.dragon-bubble'),
        bubbleText: pet.querySelector('.dragon-bubble-text'),
        sparkles: pet.querySelector('.dragon-sparkles'),
        body: chat.querySelector('.dc-body'),
        chips: chat.querySelector('.dc-chips'),
        form: chat.querySelector('.dc-input'),
        input: chat.querySelector('.dc-input input')
    };
}

// --------------------------------------------------------------------
// Khởi chạy
// --------------------------------------------------------------------
function init() {
    const ui = createUI();
    const T = () => TEXT[lang()];
    const brain = createBrain();
    let avatarUrl = FALLBACK_AVATAR;
    const setAvatars = () => document.querySelectorAll('.dragon-avatar').forEach((img) => { img.src = avatarUrl; });
    setAvatars();

    const testCanvas = document.createElement('canvas');
    const webgl = !!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));

    // ---- Trạng thái chung ----
    let chatOpen = false;
    let hidden = false;
    let sleeping = false;
    let wokenUntil = 0;
    let talkUntil = 0;
    try { localStorage.removeItem('hvlong_dragon_hidden'); } catch { /* storage bị chặn */ }

    function checkSleep() {
        const h = new Date().getHours();
        const next = (h >= SLEEP_START || h < SLEEP_END) && Date.now() > wokenUntil;
        if (next !== sleeping) {
            sleeping = next;
            ui.pet.classList.toggle('sleeping', sleeping);
            updateHeader();
        }
    }

    // ---- Bong bóng thoại ----
    let bubbleTimer = null;
    let typeTimer = null;
    let bubbleQueue = [];
    let cx = 120;   // tâm rồng theo trục X (px)
    function placeBubble() {
        const bw = ui.bubble.offsetWidth || 240;
        let shift = 0;
        if (cx - bw / 2 < 8) shift = 8 - (cx - bw / 2);
        if (cx + bw / 2 > window.innerWidth - 8) shift = window.innerWidth - 8 - (cx + bw / 2);
        ui.bubble.style.setProperty('--shift', `${shift}px`);
    }
    function say(messages, holdMs = 3200) {
        if (hidden) return;
        clearTimeout(bubbleTimer);
        clearInterval(typeTimer);
        bubbleQueue = Array.isArray(messages) ? [...messages] : [messages];
        const next = () => {
            const msg = bubbleQueue.shift();
            if (msg === undefined) return;
            const chars = Array.from(msg);
            let i = 0;
            ui.bubbleText.textContent = '';
            ui.bubble.classList.add('show');
            placeBubble();
            talkUntil = performance.now() + chars.length * 30;
            typeTimer = setInterval(() => {
                ui.bubbleText.textContent += chars[i++] || '';
                if (i >= chars.length) {
                    clearInterval(typeTimer);
                    placeBubble();
                    if (bubbleQueue.length) bubbleTimer = setTimeout(next, 1500);
                    else bubbleTimer = setTimeout(() => ui.bubble.classList.remove('show'), holdMs);
                }
            }, reduceMotion ? 0 : 26);
        };
        next();
    }
    function sparkle() {
        if (reduceMotion) return;
        for (let i = 0; i < 6; i++) {
            const s = document.createElement('span');
            s.textContent = ['✦', '✧', '⋆'][i % 3];
            s.style.setProperty('--dx', `${(Math.random() - 0.5) * 80}px`);
            s.style.setProperty('--dy', `${-25 - Math.random() * 50}px`);
            s.style.animationDelay = `${i * 40}ms`;
            ui.sparkles.appendChild(s);
            setTimeout(() => s.remove(), 1100);
        }
    }

    // ---- Khung chat ----
    function updateHeader() {
        const t = T();
        ui.chat.querySelector('.dc-name').textContent = t.name;
        ui.chat.querySelector('.dc-status-text').textContent = sleeping ? t.sleeping : t.online;
        ui.chat.classList.toggle('is-sleeping', sleeping);
        ui.chat.setAttribute('aria-label', t.name);
        ui.input.placeholder = t.placeholder;
        ui.form.querySelector('button').setAttribute('aria-label', t.send);
        ui.chat.querySelector('.dc-close').setAttribute('aria-label', t.close);
        ui.hit.setAttribute('aria-label', t.name);
        ui.chips.innerHTML = '';
        t.chips.forEach(([intent, label]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'dc-chip';
            b.textContent = label;
            b.addEventListener('click', () => ask(label, intent));
            ui.chips.appendChild(b);
        });
    }

    function addMessage(html, from = 'bot', actions = []) {
        const row = document.createElement('div');
        row.className = `dc-msg dc-${from}`;
        if (from === 'bot') {
            const av = document.createElement('img');
            av.className = 'dc-msg-avatar dragon-avatar';
            av.src = avatarUrl;
            av.alt = '';
            row.appendChild(av);
        }
        const col = document.createElement('div');
        col.className = 'dc-col';
        const bubble = document.createElement('div');
        bubble.className = 'dc-bubble';
        if (from === 'user') bubble.textContent = html;
        else bubble.innerHTML = html;      // nội dung do trang tạo, dữ liệu đã escape
        col.appendChild(bubble);
        if (actions.length) {
            const wrap = document.createElement('div');
            wrap.className = 'dc-actions';
            actions.forEach(([label, type, value]) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'dc-action';
                b.textContent = label;
                b.addEventListener('click', () => runAction(type, value));
                wrap.appendChild(b);
            });
            col.appendChild(wrap);
        }
        row.appendChild(col);
        ui.body.appendChild(row);
        ui.body.scrollTo({ top: ui.body.scrollHeight, behavior: 'smooth' });
        return row;
    }

    function runAction(type, value) {
        const mobile = window.innerWidth < 640;
        if (type === 'tab') {
            window.switchTab?.(value);
            document.getElementById('tab-section')?.scrollIntoView({ behavior: 'smooth' });
            if (mobile) toggleChat(false);
        } else if (type === 'modal') {
            toggleChat(false);
            window.openModal?.(value);
        } else if (type === 'scroll') {
            document.querySelector(value)?.scrollIntoView({ behavior: 'smooth' });
            if (mobile) toggleChat(false);
        } else if (type === 'copy') {
            window.copyText?.(value).then((ok) => addMessage(ok ? (lang() === 'en' ? 'Copied! ✅' : 'Đã sao chép! ✅') : escapeHtml(value)));
        } else if (type === 'link') {
            window.open(value, '_blank', 'noopener');
        }
    }

    function ask(text, forcedIntent) {
        const q = text.trim();
        if (!q) return;
        addMessage(q, 'user');
        const typing = addMessage('<span class="dc-typing"><i></i><i></i><i></i></span>', 'bot');
        const ans = brain(q, forcedIntent);
        talkUntil = performance.now() + 1600;
        if (ans.intent === 'fire') pet.fire?.();
        setTimeout(() => {
            typing.remove();
            addMessage(ans.text, 'bot', ans.actions || []);
        }, reduceMotion ? 50 : 550 + Math.random() * 400);
    }

    function toggleChat(force) {
        chatOpen = typeof force === 'boolean' ? force : !chatOpen;
        ui.chat.classList.toggle('open', chatOpen);
        ui.chat.setAttribute('aria-hidden', String(!chatOpen));
        ui.pet.classList.toggle('chatting', chatOpen);
        if (chatOpen) {
            ui.bubble.classList.remove('show');
            if (!ui.body.children.length) addMessage(T().intro);
            if (window.matchMedia('(hover: hover)').matches) setTimeout(() => ui.input.focus({ preventScroll: true }), 300);
        }
    }

    ui.pet.classList.toggle('is-hidden', !webgl);
    window.dragonAssistant = { open: () => toggleChat(true) };
    ui.chat.querySelector('.dc-close').addEventListener('click', () => toggleChat(false));
    ui.form.addEventListener('submit', (e) => {
        e.preventDefault();
        ask(ui.input.value);
        ui.input.value = '';
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatOpen) toggleChat(false);
    });
    window.addEventListener('languagechange', updateHeader);

    const pet = {};          // nơi gắn các hàm của phần 3D (fire…)
    checkSleep();
    updateHeader();
    setInterval(checkSleep, 30 * 1000);
    if (!webgl) return;

    // ================= Phần 3D =================
    const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(26, 1.7, 0.1, 50);
    camera.position.set(0, 1.25, 5.8);
    camera.lookAt(0, 1.08, 0);

    const key = new THREE.DirectionalLight(0xfff4e0, 2.1);
    key.position.set(2.5, 4, 3.5);
    scene.add(key);
    const rimViolet = new THREE.DirectionalLight(0x8b6bff, 1.3);
    rimViolet.position.set(-3, 2, -2.5);
    scene.add(rimViolet);
    const rimCyan = new THREE.DirectionalLight(0x4cc9ff, 1.1);
    rimCyan.position.set(3, 1, -3);
    scene.add(rimCyan);
    scene.add(new THREE.HemisphereLight(0xf8f4ff, 0x2a3a66, 0.8));
    const fill = new THREE.DirectionalLight(0xbfe3ff, 0.7);
    fill.position.set(-2, 1.5, 4);
    scene.add(fill);

    const D = buildDragon();
    scene.add(D.root);
    const fire = createFire(scene);

    // Chụp ảnh mặt rồng 3D làm avatar (khung chat, nút lề trái)
    try {
        const snapCam = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
        const headPos = new THREE.Vector3();
        D.root.updateMatrixWorld(true);
        D.head.getWorldPosition(headPos);
        snapCam.position.set(headPos.x + 0.35, headPos.y + 0.12, headPos.z + 2.6);
        snapCam.lookAt(headPos.x, headPos.y + 0.02, headPos.z);
        renderer.setSize(160, 160, false);
        renderer.render(scene, snapCam);
        avatarUrl = renderer.domElement.toDataURL('image/png');
        setAvatars();
    } catch (error) {
        console.warn('Dragon avatar snapshot failed:', error);
    }

    // ---- Kích thước & vị trí ----
    let size = 104;
    let W = 0;
    let H = 0;
    // Rồng sống ở lề phải: phạm vi đi dạo ~ 1/3 bên phải màn hình
    const maxCx = () => window.innerWidth - W / 2 + size * 0.25;
    const minCx = () => Math.min(maxCx(), Math.max(W / 2, window.innerWidth * (window.innerWidth < 640 ? 0.45 : 0.66)));
    function resize() {
        size = window.innerWidth < 640 ? 74 : window.innerWidth < 1024 ? 92 : 104;
        W = Math.round(size * 1.9);
        H = Math.round(size * 1.2);
        ui.pet.style.setProperty('--dragon-size', `${size}px`);
        ui.pet.style.width = `${W}px`;
        ui.pet.style.height = `${H}px`;
        renderer.setSize(W, H, false);
        ui.canvas.style.width = `${W}px`;
        ui.canvas.style.height = `${H}px`;
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
        cx = THREE.MathUtils.clamp(cx || maxCx(), minCx(), maxCx());
    }
    resize();
    cx = maxCx();
    window.addEventListener('resize', resize);

    // ---- Hành vi ----
    let dir = 1;
    let speed = 0;
    let walkUntil = 0;
    let hovered = false;
    let hoverStart = 0;
    let holdHintShown = false;
    let phase = 0;
    let blinkTimer = 2.5;
    let blinkT = 0;
    let facing = 0;
    let action = null;             // { type, start, dur, side }
    let nextActionAt = performance.now() + 4000;
    let lastIdleTalk = performance.now();
    let pressTimer = null;
    let suppressClick = false;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    function startWalk(fromPointerX) {
        if (sleeping || reduceMotion) return;
        dir = fromPointerX !== undefined ? (fromPointerX < cx ? 1 : -1) : (Math.random() < 0.5 ? -1 : 1);
        if (cx <= minCx() + 20) dir = 1;
        if (cx >= maxCx() - 20) dir = -1;
        walkUntil = performance.now() + 7000 + Math.random() * 4000;
        action = null;
        sparkle();
        say(pick(T().walk), 2200);
    }

    function startAction(type) {
        action = { type, start: performance.now(), dur: { look: 2200, fire: 1700, wave: 2200, flap: 1600, wag: 2000, talk: 2600 }[type], side: Math.random() < 0.5 ? -1 : 1 };
        if (type === 'talk') say(pick(T().idle), 2600);
        if (type === 'fire' && Math.random() < 0.5) say(T().fire, 1500);
    }
    pet.fire = () => { if (!sleeping) startAction('fire'); };

    ui.hit.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse') return;
        hovered = true;
        hoverStart = performance.now();
        holdHintShown = false;
        ui.pet.classList.add('hovering');
        if (chatOpen) return;
        if (sleeping) { say(T().sleepHover, 3500); return; }
        if (performance.now() > walkUntil) say(T().hover, 2600);
    });
    ui.hit.addEventListener('pointerleave', () => {
        hovered = false;
        ui.pet.classList.remove('hovering');
    });
    // Cảm ứng: nhấn giữ 1.2s để rồng đi dạo
    ui.hit.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse') return;
        clearTimeout(pressTimer);
        pressTimer = setTimeout(() => { suppressClick = true; startWalk(); }, 1200);
    });
    ['pointerup', 'pointercancel'].forEach((ev) => ui.hit.addEventListener(ev, () => clearTimeout(pressTimer)));

    const onActivate = () => {
        if (suppressClick) { suppressClick = false; return; }
        if (sleeping) {
            wokenUntil = Date.now() + WAKE_DURATION;
            checkSleep();
            sparkle();
            say(T().wake, 2500);
            setTimeout(() => toggleChat(true), 900);
            return;
        }
        sparkle();
        toggleChat();
    };
    ui.hit.addEventListener('click', onActivate);
    ui.hit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onActivate(); }
    });
    window.addEventListener('pointermove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });

    // Lời chào theo thời điểm
    setTimeout(() => {
        if (hidden || chatOpen) return;
        if (sleeping) { say(T().sleepHover, 4000); return; }
        const h = new Date().getHours();
        const g = T().greet[h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'];
        say([`${g} ${T().welcomeTail}`, T().hover[1]], 3200);
    }, 3200);

    // ---- Vòng lặp hoạt ảnh ----
    const clock = new THREE.Clock();
    const lerp = THREE.MathUtils.lerp;
    const clamp = THREE.MathUtils.clamp;
    const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
    let sleepBlend = sleeping ? 1 : 0;
    let visible = true;
    const tmpV = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();
    const tmpQ = new THREE.Quaternion();
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; clock.getDelta(); });

    function frame() {
        if (!visible || hidden) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const now = performance.now();
        const time = clock.elapsedTime;

        // Giữ chuột 3 giây → đi dạo
        if (hovered && !sleeping && !chatOpen && now > walkUntil) {
            const held = now - hoverStart;
            ui.pet.style.setProperty('--hold', String(clamp(held / HOLD_TO_WALK, 0, 1)));
            if (held > 1200 && !holdHintShown) { holdHintShown = true; say(T().hold, 1800); }
            if (held >= HOLD_TO_WALK) { startWalk(pointer.x); hoverStart = now; }
        } else {
            ui.pet.style.setProperty('--hold', '0');
        }

        const walking = now < walkUntil && !sleeping && !chatOpen;

        // Hành động ngẫu nhiên khi đứng yên
        if (!walking && !sleeping && !chatOpen && !reduceMotion) {
            if (!action && now > nextActionAt) {
                const canTalk = now - lastIdleTalk > 25000;
                const choices = ['look', 'look', 'wave', 'flap', 'wag', 'fire'];
                if (canTalk) choices.push('talk', 'talk');
                const type = pick(choices);
                if (type === 'talk') lastIdleTalk = now;
                startAction(type);
            }
        }
        if (action && now - action.start > action.dur) {
            action = null;
            nextActionAt = now + 3500 + Math.random() * 5000;
        }
        const act = action ? action.type : null;
        const actT = action ? (now - action.start) / action.dur : 0;
        const actEnv = action ? Math.sin(Math.min(1, actT) * Math.PI) : 0;   // 0→1→0

        // --- Di chuyển ---
        const targetSpeed = walking ? (hovered ? 85 : 55) * (window.innerWidth < 640 ? 0.7 : 1) : 0;
        speed = damp(speed, targetSpeed, 4, dt);
        cx += speed * dir * dt;
        if (cx < minCx()) { cx = minCx(); dir = 1; }
        if (cx > maxCx()) { cx = maxCx(); dir = -1; }
        ui.pet.style.transform = `translate3d(${cx - W / 2}px,0,0)`;
        if (ui.bubble.classList.contains('show')) placeBubble();

        // --- Hướng quay ---
        const moving = speed > 6;
        let targetFacing = moving ? dir * 0.95 : (chatOpen ? -0.2 : -0.28 + 0.1 * Math.sin(time * 0.4));
        if (act === 'fire') targetFacing = action.side * 0.9;
        facing = damp(facing, targetFacing, 6, dt);
        D.root.rotation.y = facing;

        // --- Nhịp bước ---
        phase += dt * (moving ? 5 + speed / 20 : 0);
        const stride = moving ? Math.min(1, speed / 40) : 0;
        sleepBlend = damp(sleepBlend, sleeping ? 1 : 0, 2.5, dt);
        const awake = 1 - sleepBlend;

        const breathe = Math.sin(time * (sleeping ? 1.3 : 2.2));
        const bob = Math.abs(Math.sin(phase)) * 0.06 * stride;
        D.body.position.y = bob - sleepBlend * 0.14;
        D.body.rotation.z = Math.sin(phase) * 0.06 * stride;
        D.body.rotation.x = sleepBlend * 0.12 + (moving ? 0.05 : 0) - (act === 'fire' ? actEnv * 0.08 : 0);
        D.torso.scale.set(1 + breathe * 0.015, 1.08 + breathe * 0.02, 0.95 + breathe * 0.015);

        // Chân + ngón chân co duỗi theo bước
        D.legs.forEach(({ hip, foot, toes, side }) => {
            const p = phase + (side > 0 ? Math.PI : 0);
            const lift = Math.max(0, Math.cos(p)) * stride;
            hip.rotation.x = Math.sin(p) * 0.5 * stride - sleepBlend * 1.0;
            foot.position.y = -0.36 + lift * 0.08;
            foot.rotation.x = -hip.rotation.x * 0.6 - lift * 0.25;
            toes.forEach((toe, i) => {
                toe.rotation.x = lift * 0.7 - (1 - lift) * 0.05 * stride + Math.sin(time * 1.5 + i) * 0.03 * awake;
            });
        });

        // Tay: vung khi đi, vẫy chào khi idle
        D.arms.forEach(({ shoulder, hand, fingers, side }, i) => {
            const swing = Math.sin(phase + i * Math.PI) * 0.6 * stride;
            let rx = swing + Math.sin(time * 2 + i) * 0.04 * awake + sleepBlend * 0.3;
            let rz = 0;
            if (act === 'wave' && side > 0) {
                rx = -2.2 * actEnv;
                rz = (0.4 + Math.sin(time * 14) * 0.35) * actEnv;
            }
            shoulder.rotation.x = damp(shoulder.rotation.x, rx, 10, dt);
            shoulder.rotation.z = damp(shoulder.rotation.z, rz, 10, dt);
            hand.rotation.z = act === 'wave' && side > 0 ? Math.sin(time * 14) * 0.4 * actEnv : 0;
            fingers.forEach((f, k) => { f.rotation.x = (act === 'wave' && side > 0 ? 0 : 0.35 + Math.sin(time * 3 + k) * 0.1) * awake + sleepBlend * 0.5; });
        });

        // Ngọc minh châu
        D.pearlGroup.position.y = 0.8 + Math.sin(time * 2.4) * 0.035 * awake - sleepBlend * 0.08;
        D.pearlGroup.position.x = Math.sin(time * 1.2) * 0.03 * awake;
        D.pearl.rotation.y = time * 1.2;
        D.motes.forEach((m) => {
            const u = m.userData;
            const a = time * u.sp + u.ph;
            m.position.set(Math.cos(a) * u.r, u.y + Math.sin(time * 2 + u.ph) * 0.04, Math.sin(a) * u.r);
            m.material.opacity = 0.6 + Math.sin(time * 4 + u.ph) * 0.4;
        });
        D.mane.rotation.x = Math.sin(time * 2.2) * 0.06 + (moving ? 0.1 : 0);
        D.pearlHalo.lookAt(camera.position);
        D.pearlHalo.scale.setScalar(1 + Math.sin(time * 3) * 0.12);
        D.pearlLight.intensity = 0.9 + Math.sin(time * 3) * 0.3;
        D.pearl.material.emissiveIntensity = 0.45 + Math.sin(time * 3) * 0.15;

        // Cánh
        const flapBoost = act === 'flap' ? actEnv : act === 'fire' ? actEnv * 0.6 : 0;
        const flapSpeed = flapBoost > 0.05 ? 13 : moving ? 6 : 2.2;
        const flapAmp = 0.16 + flapBoost * 0.6 + (moving ? 0.15 : 0);
        D.wings.forEach(({ pivot, side }) => {
            const flap = Math.sin(time * flapSpeed) * flapAmp * awake;
            pivot.rotation.y = side * (-0.55 + flap * 0.6) * (1 - sleepBlend * 0.4) - side * sleepBlend * 0.5;
            pivot.rotation.z = side * (0.25 + flap) * awake + side * sleepBlend * -0.3;
            pivot.rotation.x = -0.15 - sleepBlend * 0.2;
        });

        // Đuôi quẫy
        const wag = act === 'wag' ? actEnv : 0;
        const tailAmp = (0.05 + wag * 0.12 + (moving ? 0.03 : 0)) * (1 - sleepBlend * 0.6);
        const tailSpeed = wag > 0.05 ? 10 : sleeping ? 1.2 : 3;
        let lastPos = null;
        D.tailSegs.forEach((seg) => {
            const t = seg.userData.t;
            const b = seg.userData.base;
            seg.position.set(
                b.x + Math.sin(time * tailSpeed - t * 4) * tailAmp * t * 2.4,
                b.y + Math.sin(time * tailSpeed * 0.7 - t * 3) * 0.03 * t - sleepBlend * 0.12 * t + wag * 0.08 * t,
                b.z + sleepBlend * t * 0.25
            );
            lastPos = seg.position;
        });
        D.tailTip.position.set(lastPos.x + 0.02, lastPos.y + 0.13, lastPos.z);
        D.tailTip.rotation.z = Math.sin(time * tailSpeed) * 0.25;
        D.tailTip.scale.setScalar(1.15 + Math.sin(time * 8) * 0.06);

        // Đầu: nhìn chuột, lắc qua lại khi "look", ngửa khi phun lửa
        const rect = ui.canvas.getBoundingClientRect();
        const ccx = rect.left + rect.width / 2;
        const ccy = rect.top + rect.height * 0.3;
        const lookY = clamp((pointer.x - ccx) / (window.innerWidth * 0.5), -1, 1) * 0.6;
        const lookX = clamp((pointer.y - ccy) / (window.innerHeight * 0.6), -1, 1) * 0.35;
        let yaw = (lookY - facing * 0.6) * awake;
        let pitch = lookX * awake + sleepBlend * 0.42;
        let roll = Math.sin(time * 1.5) * 0.04 * awake + sleepBlend * 0.18 + Math.sin(phase) * 0.05 * stride;
        if (act === 'look') {
            yaw = Math.sin(actT * Math.PI * 4) * 0.65 * actEnv;
            roll += Math.sin(actT * Math.PI * 4) * 0.08 * actEnv;
        }
        if (act === 'fire') {
            yaw = action.side * 0.15 * actEnv;
            pitch = -0.05 - 0.1 * actEnv;
        }
        D.head.rotation.y = damp(D.head.rotation.y, clamp(yaw, -0.8, 0.8), 6, dt);
        D.head.rotation.x = damp(D.head.rotation.x, pitch, 6, dt);
        D.head.rotation.z = roll;
        D.neck.position.y = 1.28 + breathe * 0.01 + bob * 0.3;

        // Mắt
        D.eyes.forEach(({ iris, pupil }) => {
            const ox = clamp(lookY, -0.5, 0.5) * 0.04;
            const oy = clamp(-lookX, -0.5, 0.5) * 0.04;
            iris.position.x = ox;
            iris.position.y = oy;
            pupil.position.x = ox * 1.2;
            pupil.position.y = oy * 1.2;
        });
        blinkTimer -= dt;
        if (blinkTimer <= 0) {
            blinkT = 0.16;
            blinkTimer = Math.random() < 0.2 ? 0.25 : 2.2 + Math.random() * 3.5;   // đôi khi chớp 2 lần
        }
        blinkT = Math.max(0, blinkT - dt);
        const blink = blinkT > 0 ? Math.sin((blinkT / 0.16) * Math.PI) : 0;
        const squint = act === 'fire' ? 0.45 * actEnv : 0;
        const lidClose = Math.max(sleepBlend, blink, squint);
        D.eyes.forEach(({ lid }) => { lid.rotation.x = lerp(-0.35, 1.5, lidClose); });

        // Miệng: nói / phun lửa
        const talking = now < talkUntil && !sleeping;
        let jawOpen = talking ? 0.12 + Math.abs(Math.sin(time * 16)) * 0.22 : 0;
        if (act === 'fire') jawOpen = 0.45 * Math.min(1, actEnv * 2);
        if (sleeping) jawOpen = 0.04 + Math.max(0, Math.sin(time * 1.3)) * 0.04;
        D.jaw.rotation.x = damp(D.jaw.rotation.x, jawOpen, 18, dt);
        D.mouthInside.scale.y = 0.35 + D.jaw.rotation.x * 1.6;

        // Phun lửa: phát hạt từ miệng theo hướng mặt
        const firing = act === 'fire' && actT > 0.15 && actT < 0.85;
        if (firing) {
            D.mouthInside.getWorldPosition(tmpV);
            D.head.getWorldQuaternion(tmpQ);
            tmpDir.set(0, -0.15, 1).applyQuaternion(tmpQ).normalize();
            tmpV.addScaledVector(tmpDir, 0.12);
            fire.emit(tmpV, tmpDir, 3);
        }
        fire.update(dt, firing);

        // Râu uốn lượn
        D.whiskers.forEach(({ base, segs, side }) => {
            base.rotation.x = 0.25 + Math.sin(time * 1.8 + side) * 0.08;
            segs.forEach((seg, i) => {
                if (i === 0) return;
                const wave = Math.sin(time * 2.6 - i * 0.7 + side) * (0.12 + (moving ? 0.08 : 0));
                seg.rotation.z = -side * (0.16 + wave + sleepBlend * 0.12);
                seg.rotation.x = Math.sin(time * 2 - i * 0.5) * 0.08 + (moving ? 0.06 : 0);
            });
        });
        D.crest.rotation.x = Math.sin(time * 3) * 0.05 + (moving ? -0.08 : 0);

        // Bóng
        const sh = 1 - bob * 2;
        D.shadow.scale.set(sh * (1 + Math.abs(facing) * 0.25), sh, 1);

        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(frame);
}

try {
    init();
} catch (error) {
    console.warn('Dragon assistant could not start:', error);
}
