// =====================================================================
//  Trợ lý Rồng — linh vật 3D của portfolio (Three.js, dựng thủ tục)
//  - Rồng vàng chibi: vảy, sừng, râu, bờm lửa, cánh màng, đuôi lửa, ngọc minh châu
//  - Đi lại dọc chân trang, quay đầu nhìn theo chuột, chớp mắt, thở
//  - Hover: hiện lời chào + chạy nhanh hơn; Click: mở khung trò chuyện
//  - 23:00 – 06:00 (giờ máy người xem): rồng ngủ, có thể bấm để đánh thức
// =====================================================================
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const EMAIL = 'hvlongg@gmail.com';
const PHONE = '0364 892 903';
const SLEEP_START = 23;
const SLEEP_END = 6;
const WAKE_DURATION = 3 * 60 * 1000;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang = () => (window.i18n?.language === 'en' ? 'en' : 'vi');

// --------------------------------------------------------------------
// Nội dung song ngữ
// --------------------------------------------------------------------
const TEXT = {
    vi: {
        name: 'Trợ lý Rồng',
        online: 'Đang trực tuyến',
        sleeping: 'Đang ngủ · thức dậy lúc 6:00',
        hover: ['Xin chào! Bạn khỏe không? 👋', 'Muốn hỏi gì nào? Tôi là Trợ lý Rồng 🐉 Bấm vào tôi nhé!'],
        run: ['Hihi, nhột quá! 🏃', 'Bắt được tôi thì hỏi gì cũng được nha! ✨', 'Rồng chạy nhanh lắm đó~ 💨'],
        sleepHover: 'Zzz… Rồng đang ngủ (23h – 6h) 😴 Bấm nhẹ để đánh thức nhé!',
        wake: 'Oáp… ai gọi Rồng đấy? 😪 Thôi được, hỏi gì nào?',
        greet: { morning: 'Chào buổi sáng! ☀️', afternoon: 'Chào buổi chiều! 🌤️', evening: 'Chào buổi tối! 🌙' },
        welcomeTail: 'Tôi là Trợ lý Rồng của Long 🐉',
        placeholder: 'Nhập câu hỏi của bạn…',
        send: 'Gửi',
        close: 'Đóng',
        hide: 'Ẩn rồng',
        show: 'Gọi Trợ lý Rồng',
        intro: 'Xin chào! Tôi là <b>Trợ lý Rồng</b> 🐉 — linh vật của portfolio này. Bạn muốn tìm hiểu gì về Long nào?',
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
        hover: ['Hello there! How are you? 👋', 'What would you like to ask? I’m the Dragon Assistant 🐉 Click me!'],
        run: ['Hehe, that tickles! 🏃', 'Catch me and ask me anything! ✨', 'Dragons are fast~ 💨'],
        sleepHover: 'Zzz… the dragon is sleeping (11pm – 6am) 😴 Click gently to wake it!',
        wake: 'Yawn… who woke the dragon? 😪 Alright, what do you need?',
        greet: { morning: 'Good morning! ☀️', afternoon: 'Good afternoon! 🌤️', evening: 'Good evening! 🌙' },
        welcomeTail: 'I’m Long’s Dragon Assistant 🐉',
        placeholder: 'Type your question…',
        send: 'Send',
        close: 'Close',
        hide: 'Hide dragon',
        show: 'Call the Dragon Assistant',
        intro: 'Hi! I’m the <b>Dragon Assistant</b> 🐉 — this portfolio’s mascot. What would you like to know about Long?',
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

// Câu trả lời theo ý định. actions: [label, type, value]
const ANSWERS = {
    greet: {
        vi: { text: 'Chào bạn! Rồng khỏe lắm, cảm ơn nha 😊 Bạn muốn xem <b>dự án</b>, <b>kỹ năng</b> hay <b>cách liên hệ</b> với Long?' },
        en: { text: 'Hi! The dragon is doing great, thanks 😊 Would you like to see <b>projects</b>, <b>skills</b> or <b>how to contact</b> Long?' }
    },
    who: {
        vi: { text: 'Tôi là <b>Trợ lý Rồng</b> — rồng vàng giữ ngọc minh châu, linh vật của trang này 🐉✨ Ban ngày tôi đi tuần quanh trang và trả lời câu hỏi; từ <b>23h đến 6h</b> tôi đi ngủ. Di chuột vào tôi là tôi chạy nhanh hơn đó!' },
        en: { text: 'I’m the <b>Dragon Assistant</b> — a golden dragon guarding a pearl, this site’s mascot 🐉✨ By day I patrol the page and answer questions; from <b>11pm to 6am</b> I sleep. Hover over me and I’ll run faster!' }
    },
    projects: {
        vi: {
            text: 'Một số dự án nổi bật của Long:<br>• <b>SmartAttendanceAI</b> — điểm danh bằng nhận diện khuôn mặt (YOLOv8 + FaceNet)<br>• <b>Bếp Việt</b> — gợi ý món & trợ lý nấu ăn AI dùng RAG<br>• <b>EduQuiz</b> — học flashcard, game ôn luyện, thi trắc nghiệm',
            actions: [['Xem tất cả dự án', 'tab', 'projects'], ['SmartAttendanceAI', 'modal', 'smartattendance'], ['Bếp Việt', 'modal', 'familymeal']]
        },
        en: {
            text: 'Some of Long’s highlighted projects:<br>• <b>SmartAttendanceAI</b> — face-recognition attendance (YOLOv8 + FaceNet)<br>• <b>Bếp Việt</b> — meal recommendations & RAG cooking assistant<br>• <b>EduQuiz</b> — flashcards, review games and quizzes',
            actions: [['View all projects', 'tab', 'projects'], ['SmartAttendanceAI', 'modal', 'smartattendance'], ['Bếp Việt', 'modal', 'familymeal']]
        }
    },
    ai: {
        vi: {
            text: 'Về AI, Long làm <b>Computer Vision</b> (YOLOv8, FaceNet, OpenCV, OCR), <b>RAG</b> cho trợ lý hội thoại, và hiện tham gia chương trình <b>AI in Action – Vingroup</b> với dữ liệu xe tự hành ADAS của VinFast.',
            actions: [['SmartAttendanceAI', 'modal', 'smartattendance'], ['AI in Action', 'modal', 'vinai'], ['OCR Vision', 'modal', 'ai-vision']]
        },
        en: {
            text: 'On the AI side, Long works on <b>Computer Vision</b> (YOLOv8, FaceNet, OpenCV, OCR), <b>RAG</b> for conversational assistants, and is currently in the <b>AI in Action – Vingroup</b> program working with VinFast ADAS autonomous-driving data.',
            actions: [['SmartAttendanceAI', 'modal', 'smartattendance'], ['AI in Action', 'modal', 'vinai'], ['OCR Vision', 'modal', 'ai-vision']]
        }
    },
    skills: {
        vi: {
            text: 'Kỹ năng chính:<br>• <b>Phần mềm:</b> Java, Spring Boot, Microservices, JavaScript, React, Next.js, NodeJS<br>• <b>AI:</b> Python, OpenCV, YOLO, FaceNet, OCR, OR-Tools<br>• <b>Công cụ:</b> Docker, GitHub, SQL Server, MySQL',
            actions: [['Xem bảng kỹ năng', 'tab', 'skills']]
        },
        en: {
            text: 'Core skills:<br>• <b>Software:</b> Java, Spring Boot, Microservices, JavaScript, React, Next.js, NodeJS<br>• <b>AI:</b> Python, OpenCV, YOLO, FaceNet, OCR, OR-Tools<br>• <b>Tools:</b> Docker, GitHub, SQL Server, MySQL',
            actions: [['View skills', 'tab', 'skills']]
        }
    },
    experience: {
        vi: {
            text: 'Kinh nghiệm:<br>• <b>10/2026 – nay:</b> AI in Action – Vingroup (VinUni, dự án ADAS VinFast)<br>• <b>04/2026 – nay:</b> Kỹ sư lập trình tại Orit — chuyển đổi số sản xuất, OR-Tools<br>• <b>06–12/2025:</b> Thực tập sinh & kỹ sư tại Du học Huy Hoàng',
            actions: [['Xem hành trình', 'tab', 'journey'], ['Orit', 'modal', 'orit']]
        },
        en: {
            text: 'Experience:<br>• <b>10/2026 – now:</b> AI in Action – Vingroup (VinUni, VinFast ADAS project)<br>• <b>04/2026 – now:</b> Software Engineer at Orit — manufacturing digitalization, OR-Tools<br>• <b>06–12/2025:</b> Intern & engineer at Huy Hoàng Overseas Study',
            actions: [['View journey', 'tab', 'journey'], ['Orit', 'modal', 'orit']]
        }
    },
    education: {
        vi: {
            text: 'Long học ngành <b>Công nghệ Thông tin</b> tại Đại học Công nghệ Đông Á (2022 – 08/2026), GPA 2.95/4.0, đạt giải ở các cuộc thi nghiên cứu khoa học như VietFuture, SV.Startup.',
            actions: [['Chi tiết', 'modal', 'eaut']]
        },
        en: {
            text: 'Long studied <b>Information Technology</b> at East Asia University of Technology (2022 – 08/2026), GPA 2.95/4.0, with awards in research competitions such as VietFuture and SV.Startup.',
            actions: [['Details', 'modal', 'eaut']]
        }
    },
    activities: {
        vi: { text: 'Ngoài code, Long tham gia Đại hội Đoàn toàn quốc, cuộc thi VietFuture, tình nguyện hội chợ xuân và học kỹ năng PCCC 🔥', actions: [['Xem hoạt động', 'scroll', '#featured-activities']] },
        en: { text: 'Beyond code, Long joined the National Youth Union Congress, the VietFuture competition, a spring-fair volunteer program and fire-safety training 🔥', actions: [['View activities', 'scroll', '#featured-activities']] }
    },
    contact: {
        vi: {
            text: `Bạn có thể liên hệ Long qua:<br>📧 <b>${EMAIL}</b><br>📞 <b>${PHONE}</b> (Zalo)<br>Hoặc gửi tin nhắn ngay bằng form bên dưới nhé!`,
            actions: [['Mở form liên hệ', 'scroll', '#contact'], ['Sao chép email', 'copy', EMAIL], ['LinkedIn', 'link', 'https://www.linkedin.com/in/hvlonggg/']]
        },
        en: {
            text: `You can reach Long via:<br>📧 <b>${EMAIL}</b><br>📞 <b>${PHONE}</b> (Zalo)<br>Or send a message right away using the form below!`,
            actions: [['Open contact form', 'scroll', '#contact'], ['Copy email', 'copy', EMAIL], ['LinkedIn', 'link', 'https://www.linkedin.com/in/hvlonggg/']]
        }
    },
    hire: {
        vi: {
            text: 'Long đang <b>mở cho cơ hội hợp tác & việc làm</b> ở mảng Software Engineering và AI 🤝 Cách nhanh nhất là gửi email kèm mô tả công việc/dự án — Rồng sẽ nhắc Long trả lời sớm!',
            actions: [['Gửi tin nhắn', 'scroll', '#contact'], ['GitHub', 'link', 'https://github.com/HvLonggg']]
        },
        en: {
            text: 'Long is <b>open to collaboration & job opportunities</b> in Software Engineering and AI 🤝 The fastest way is an email with the role/project description — the dragon will remind Long to reply soon!',
            actions: [['Send a message', 'scroll', '#contact'], ['GitHub', 'link', 'https://github.com/HvLonggg']]
        }
    },
    sleep: {
        vi: { text: `Rồng ngủ từ <b>23h đến 6h</b> sáng theo giờ máy của bạn (bây giờ là ${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}). Ban ngày thì luôn sẵn sàng! ⏰` },
        en: { text: 'The dragon sleeps from <b>11pm to 6am</b> on your local time. During the day it’s always ready! ⏰' }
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
        vi: { text: 'Hmm, câu này hơi khó với Rồng 🤔 Bạn thử hỏi về <b>dự án</b>, <b>kỹ năng</b>, <b>kinh nghiệm</b>, <b>học vấn</b> hoặc <b>liên hệ</b> nhé — hoặc gửi thẳng câu hỏi cho Long qua email!', actions: [['Gửi cho Long', 'scroll', '#contact']] },
        en: { text: 'Hmm, that one’s tricky for a dragon 🤔 Try asking about <b>projects</b>, <b>skills</b>, <b>experience</b>, <b>education</b> or <b>contact</b> — or send your question straight to Long by email!', actions: [['Message Long', 'scroll', '#contact']] }
    }
};

const INTENTS = [
    ['thanks', /\b(cam on|thank|thanks|tks|cam ơn)\b/],
    ['bye', /\b(tam biet|bye|goodbye|see you)\b/],
    ['who', /(ban la ai|la ai|who are you|\brong\b|dragon|tro ly|assistant|pet)/],
    ['sleep', /(\bngu\b|sleep|may gio|what time|\bgio\b)/],
    ['hire', /(tuyen|hire|hiring|\bcv\b|resume|hop tac|collab|freelance|co hoi|opportunit|job offer)/],
    ['contact', /(lien he|contact|email|mail|dien thoai|\bsdt\b|phone|zalo|facebook|linkedin|github|\bgoi\b|call)/],
    ['ai', /(\bai\b|yolo|vision|thi giac|nhan dien|\bocr\b|facenet|adas|machine learning|\bml\b|\brag\b)/],
    ['projects', /(du an|project|san pham|smartattendance|eduquiz|bep viet|family meal|portfolio|lam gi)/],
    ['skills', /(ky nang|skill|cong nghe|tech|stack|java|react|python|spring|ngon ngu|language|framework)/],
    ['experience', /(kinh nghiem|lam viec|cong ty|experience|work|orit|vingroup|vinfast|huy hoang|cong viec)/],
    ['education', /(hoc van|truong|dai hoc|education|university|gpa|tot nghiep|thpt|eaut|degree|study)/],
    ['activities', /(hoat dong|activit|tinh nguyen|volunteer|cuoc thi|competition|doan)/],
    ['greet', /(xin chao|\bchao\b|hello|\bhi\b|\bhey\b|khoe khong|how are you|alo)/]
];

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();

function detectIntent(input) {
    const text = ` ${normalize(input)} `;
    const hit = INTENTS.find(([, re]) => re.test(text));
    return hit ? hit[0] : 'fallback';
}

// --------------------------------------------------------------------
// Texture thủ tục: vảy rồng & vân bụng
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

    // Vẽ từng hàng vảy, hàng sau chồng lên nửa trên hàng trước (giống vảy cá).
    for (let row = -1; row <= size / r + 1; row++) {
        const y = row * r;
        const offset = row % 2 ? r : 0;
        for (let col = -1; col <= size / (2 * r) + 1; col++) {
            const x = col * 2 * r + offset;
            for (const [ctx, inner, mid, edge] of [
                [c, '#ffffff', '#fff7e6', '#e6c886'],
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
        g.addColorStop(0, '#fff8e6');
        g.addColorStop(0.75, '#ffe9b8');
        g.addColorStop(1, '#d9a95a');
        ctx.fillStyle = g;
        ctx.fillRect(0, y0, 64, h);
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
}

function makeShadowTexture() {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(0,0,0,0.55)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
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
            color: 0xf2b23a, metalness: 0.78, roughness: 0.3, map: scales.map,
            bumpMap: scales.bump, bumpScale: 0.45, clearcoat: 0.7, clearcoatRoughness: 0.22,
            sheen: 0.4, sheenColor: new THREE.Color(0xffd27a)
        }),
        goldSmooth: new THREE.MeshPhysicalMaterial({ color: 0xf4b740, metalness: 0.8, roughness: 0.26, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
        belly: new THREE.MeshPhysicalMaterial({ map: makeBellyTexture(), metalness: 0.25, roughness: 0.45, clearcoat: 0.4 }),
        ivory: new THREE.MeshPhysicalMaterial({ color: 0xfff1d2, metalness: 0.1, roughness: 0.35, clearcoat: 0.9, clearcoatRoughness: 0.15 }),
        flame: new THREE.MeshPhysicalMaterial({ color: 0xff5a1f, emissive: 0xb02a00, emissiveIntensity: 0.35, metalness: 0.35, roughness: 0.35, clearcoat: 0.6 }),
        membrane: new THREE.MeshPhysicalMaterial({
            color: 0xff9a3c, emissive: 0x7a2600, emissiveIntensity: 0.25, metalness: 0.2, roughness: 0.45,
            side: THREE.DoubleSide, transparent: true, opacity: 0.92, sheen: 0.6, sheenColor: new THREE.Color(0xffc27a)
        }),
        white: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 }),
        iris: new THREE.MeshPhysicalMaterial({ color: 0x7a3c05, emissive: 0x401800, emissiveIntensity: 0.4, roughness: 0.2, clearcoat: 1 }),
        pupil: new THREE.MeshPhysicalMaterial({ color: 0x0a0604, roughness: 0.1, clearcoat: 1 }),
        shine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
        dark: new THREE.MeshStandardMaterial({ color: 0x3a1606, roughness: 0.6 }),
        blush: new THREE.MeshBasicMaterial({ color: 0xff6b8a, transparent: true, opacity: 0.38, depthWrite: false }),
        pearl: new THREE.MeshPhysicalMaterial({
            color: 0xa8e9ff, emissive: 0x22b8ff, emissiveIntensity: 0.6, metalness: 0, roughness: 0.05,
            clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, transparent: true, opacity: 0.95
        })
    };

    const sphere = (r, mat, w = 40, h = 28) => new THREE.Mesh(new THREE.SphereGeometry(r, w, h), mat);
    const root = new THREE.Group();          // dịch chuyển & xoay hướng
    const body = new THREE.Group();          // nhún/thở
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

    // Gai lưng dọc sống lưng
    const spikeGeo = new THREE.ConeGeometry(1, 1, 14);
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < 6; i++) {
        const a = 0.35 + i * 0.22;
        const n = new THREE.Vector3(0, Math.cos(a) * 1.08, -Math.sin(a) * 0.95).normalize();
        const spike = new THREE.Mesh(spikeGeo, M.flame);
        const s = 0.09 - i * 0.007;
        spike.scale.set(s * 0.75, s * 1.9, s * 0.45);
        spike.position.set(0, 0.74 + Math.cos(a) * 0.59, -Math.sin(a) * 0.52);
        spike.quaternion.setFromUnitVectors(up, n);
        body.add(spike);
    }

    // --- Ngọc minh châu ---
    const pearlGroup = new THREE.Group();
    pearlGroup.position.set(0, 0.78, 0.6);
    const pearl = sphere(0.13, M.pearl, 40, 28);
    pearlGroup.add(pearl);
    const pearlLight = new THREE.PointLight(0x7fdcff, 1.4, 1.6, 2);
    pearlGroup.add(pearlLight);
    const pearlHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.2, 48),
        new THREE.MeshBasicMaterial({ color: 0x9be8ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
    );
    pearlGroup.add(pearlHalo);
    body.add(pearlGroup);

    // --- Tay (ôm ngọc) ---
    const arms = [];
    for (const side of [-1, 1]) {
        const shoulder = new THREE.Group();
        shoulder.position.set(side * 0.4, 0.95, 0.22);
        const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.2, 8, 16), M.gold);
        upper.position.set(0, -0.12, 0.06);
        upper.rotation.set(-0.9, 0, side * 0.5);
        shoulder.add(upper);
        const paw = sphere(0.095, M.goldSmooth);
        paw.scale.set(1, 0.85, 1.1);
        paw.position.set(-side * 0.13, -0.2, 0.24);
        shoulder.add(paw);
        for (let k = -1; k <= 1; k++) {
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 10), M.ivory);
            claw.position.set(-side * 0.13 + k * 0.045, -0.2, 0.34);
            claw.rotation.x = Math.PI / 2;
            shoulder.add(claw);
        }
        body.add(shoulder);
        arms.push(shoulder);
    }

    // --- Chân ---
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
        for (let k = -1; k <= 1; k++) {
            const claw = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 10), M.ivory);
            claw.position.set(k * 0.075, -0.03, 0.22);
            claw.rotation.x = Math.PI / 2;
            foot.add(claw);
        }
        hip.add(foot);
        body.add(hip);
        legs.push({ hip, foot, side });
    }

    // --- Đuôi (chuỗi khúc) ---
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
            const spike = new THREE.Mesh(spikeGeo, M.flame);
            const s = THREE.MathUtils.lerp(0.075, 0.04, t);
            spike.scale.set(s * 0.7, s * 1.8, s * 0.4);
            spike.position.y = THREE.MathUtils.lerp(0.21, 0.055, t) * 0.85;
            spike.rotation.x = -0.5;
            seg.add(spike);
        }
    }
    // Chóp đuôi hình ngọn lửa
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

    // --- Cánh ---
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
        wing.add(new THREE.Mesh(wingGeo, M.membrane));
        boneCurves.forEach((curve, i) => {
            wing.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, i === 0 ? 0.026 : 0.014, 8, false), M.goldSmooth));
        });
        const knuckle = sphere(0.04, M.goldSmooth, 16, 12);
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
    head.scale.setScalar(1.14);           // đầu to kiểu chibi
    neck.add(head);

    const skull = sphere(0.5, M.gold, 56, 40);
    skull.scale.set(1.06, 0.92, 0.95);
    head.add(skull);

    const snout = sphere(0.3, M.gold, 48, 32);
    snout.scale.set(1.08, 0.74, 0.92);
    snout.position.set(0, -0.13, 0.36);
    head.add(snout);

    const chin = sphere(0.22, M.belly, 32, 24);
    chin.scale.set(1.1, 0.5, 0.9);
    chin.position.set(0, -0.25, 0.36);
    head.add(chin);

    for (const side of [-1, 1]) {
        const nostril = sphere(0.032, M.dark, 16, 12);
        nostril.scale.set(1, 0.7, 0.6);
        nostril.position.set(side * 0.1, -0.06, 0.63);
        head.add(nostril);
        const blush = new THREE.Mesh(new THREE.CircleGeometry(0.075, 24), M.blush);
        blush.position.set(side * 0.33, -0.12, 0.36);
        blush.rotation.y = side * 0.75;
        head.add(blush);
    }

    // Miệng cười (có thể mở khi nói)
    const mouth = new THREE.Group();
    mouth.position.set(0, -0.2, 0.6);
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.011, 8, 32, Math.PI), M.dark);
    smile.rotation.z = Math.PI;
    mouth.add(smile);
    const mouthOpen = sphere(0.06, M.dark, 20, 14);
    mouthOpen.scale.set(1.1, 0.05, 0.5);
    mouthOpen.position.y = -0.03;
    mouth.add(mouthOpen);
    head.add(mouth);
    for (const side of [-1, 1]) {
        const fang = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.04, 8), M.ivory);
        fang.position.set(side * 0.045, -0.085, 0.005);
        fang.rotation.x = Math.PI;
        mouth.add(fang);
    }

    // Mắt to long lanh + mí mắt để chớp/ngủ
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
        const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.12, 6, 12), M.flame);
        brow.position.set(side * 0.01, 0.16, 0.04);
        brow.rotation.z = Math.PI / 2 + side * 0.25;
        eye.add(brow);
        head.add(eye);
        eyes.push({ eye, lid, iris, pupil });
    }

    // Sừng cong nhiều đốt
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
            const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 14), M.ivory);
            mesh.position.y = h / 2;
            seg.add(mesh);
            parent.add(seg);
            parent = seg;
        }
        return base;
    };
    head.add(makeHorn(-1), makeHorn(1));

    // Tai vây
    for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 18), M.membrane);
        ear.scale.z = 0.35;
        ear.position.set(side * 0.46, 0.08, -0.08);
        ear.rotation.set(0, side * 0.4, -side * 1.15);
        head.add(ear);
    }

    // Bờm lửa trên đỉnh đầu
    const crest = new THREE.Group();
    for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(spikeGeo, M.flame);
        const s = 0.11 - i * 0.015;
        fin.scale.set(s * 0.8, s * 2.2, s * 0.35);
        const a = 0.15 + i * 0.32;
        fin.position.set(0, Math.cos(a) * 0.46, -Math.sin(a) * 0.46 - 0.02);
        fin.rotation.x = -a - 0.35;
        crest.add(fin);
    }
    head.add(crest);

    // Râu rồng (đặc trưng rồng Việt)
    const whiskers = [];
    for (const side of [-1, 1]) {
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(side * 0.2, -0.1, 0.56),
            new THREE.Vector3(side * 0.42, -0.16, 0.62),
            new THREE.Vector3(side * 0.66, -0.08, 0.5),
            new THREE.Vector3(side * 0.82, -0.2, 0.36)
        ]);
        const w = new THREE.Group();
        w.position.set(side * 0.2, -0.1, 0.56);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.013, 8, false), M.flame);
        tube.position.set(-side * 0.2, 0.1, -0.56);
        w.add(tube);
        head.add(w);
        whiskers.push({ w, side });
    }

    // Bóng đổ mềm
    const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.8, 1.8),
        new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.005;
    root.add(shadow);

    return { root, body, torso, head, neck, eyes, mouthOpen, smile, arms, legs, wings, tailSegs, tailTip, tailCurve, pearlGroup, pearl, pearlHalo, pearlLight, whiskers, crest, shadow };
}

// --------------------------------------------------------------------
// Giao diện HTML (bong bóng chat, Zzz, khung trò chuyện)
// --------------------------------------------------------------------
function createUI() {
    const pet = document.createElement('div');
    pet.className = 'dragon-pet';
    pet.id = 'dragonPet';
    pet.innerHTML = `
        <div class="dragon-bubble" aria-live="polite"><span class="dragon-bubble-text"></span></div>
        <div class="dragon-zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></div>
        <div class="dragon-sparkles" aria-hidden="true"></div>
        <canvas class="dragon-canvas" tabindex="0" role="button"></canvas>`;
    document.body.appendChild(pet);

    const chat = document.createElement('section');
    chat.className = 'dragon-chat';
    chat.id = 'dragonChat';
    chat.setAttribute('role', 'dialog');
    chat.setAttribute('aria-hidden', 'true');
    chat.innerHTML = `
        <header class="dc-header">
            <div class="dc-avatar" aria-hidden="true">🐉</div>
            <div class="dc-meta">
                <strong class="dc-name"></strong>
                <span class="dc-status"><i></i><span class="dc-status-text"></span></span>
            </div>
            <button type="button" class="dc-icon-btn dc-hide"><i class="fas fa-eye-slash"></i></button>
            <button type="button" class="dc-icon-btn dc-close"><i class="fas fa-xmark"></i></button>
        </header>
        <div class="dc-body" role="log" aria-live="polite"></div>
        <div class="dc-chips"></div>
        <form class="dc-input" autocomplete="off">
            <input type="text" maxlength="200" />
            <button type="submit"><i class="fas fa-paper-plane"></i></button>
        </form>`;
    document.body.appendChild(chat);

    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.className = 'dragon-launcher';
    launcher.innerHTML = '<span aria-hidden="true">🐉</span>';
    document.body.appendChild(launcher);

    return {
        pet, chat, launcher,
        canvas: pet.querySelector('canvas'),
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
    const testCanvas = document.createElement('canvas');
    if (!(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'))) return;

    const ui = createUI();
    const T = () => TEXT[lang()];

    // ---- Renderer ----
    const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 50);
    camera.position.set(0, 1.25, 5.8);
    camera.lookAt(0, 1.08, 0);

    const key = new THREE.DirectionalLight(0xfff1d6, 2.2);
    key.position.set(2.5, 4, 3.5);
    scene.add(key);
    const rimViolet = new THREE.DirectionalLight(0x9b6bff, 1.6);
    rimViolet.position.set(-3, 2, -2.5);
    scene.add(rimViolet);
    const rimCyan = new THREE.DirectionalLight(0x37d8ff, 1.0);
    rimCyan.position.set(3, 1, -3);
    scene.add(rimCyan);
    scene.add(new THREE.HemisphereLight(0xfff4e0, 0x2a1a40, 0.5));

    const D = buildDragon();
    scene.add(D.root);

    // ---- Kích thước ----
    let size = 190;
    function resize() {
        size = window.innerWidth < 640 ? 132 : window.innerWidth < 1024 ? 160 : 190;
        ui.pet.style.setProperty('--dragon-size', `${size}px`);
        renderer.setSize(size, size, false);
        ui.canvas.style.width = ui.canvas.style.height = `${size}px`;
        x = Math.min(x, maxX());
    }

    // ---- Trạng thái ----
    let x = 24;
    let dir = 1;
    let speed = 0;
    let mode = 'walk';                // walk | idle
    let modeTimer = 3;
    let hovered = false;
    let excitedUntil = 0;
    let chatOpen = false;
    let hidden = false;
    let wokenUntil = 0;
    let sleeping = false;
    let phase = 0;
    let blinkTimer = 2.5;
    let blinkT = 0;
    let talkUntil = 0;
    let facing = 0;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const minX = () => 8;
    const maxX = () => Math.max(minX(), window.innerWidth - size - (window.innerWidth < 640 ? 8 : 80));

    try { hidden = localStorage.getItem('hvlong_dragon_hidden') === '1'; } catch { /* storage có thể bị chặn */ }

    function checkSleep() {
        const h = new Date().getHours();
        const night = h >= SLEEP_START || h < SLEEP_END;
        const next = night && Date.now() > wokenUntil;
        if (next !== sleeping) {
            sleeping = next;
            ui.pet.classList.toggle('sleeping', sleeping);
            updateHeader();
        }
    }

    // ---- Bong bóng lời thoại ----
    let bubbleTimer = null;
    let typeTimer = null;
    let bubbleQueue = [];

    function placeBubble() {
        const bw = ui.bubble.offsetWidth || 240;
        const center = x + size / 2;
        let shift = 0;
        if (center - bw / 2 < 8) shift = 8 - (center - bw / 2);
        if (center + bw / 2 > window.innerWidth - 8) shift = window.innerWidth - 8 - (center + bw / 2);
        ui.bubble.style.setProperty('--shift', `${shift}px`);
    }

    function say(messages, holdMs = 3200) {
        const list = Array.isArray(messages) ? [...messages] : [messages];
        clearTimeout(bubbleTimer);
        clearInterval(typeTimer);
        bubbleQueue = list;
        const next = () => {
            const msg = bubbleQueue.shift();
            if (msg === undefined) {
                bubbleTimer = setTimeout(() => ui.bubble.classList.remove('show'), holdMs);
                return;
            }
            const chars = Array.from(msg);
            let i = 0;
            ui.bubbleText.textContent = '';
            ui.bubble.classList.add('show');
            placeBubble();
            talkUntil = performance.now() + chars.length * 28;
            typeTimer = setInterval(() => {
                ui.bubbleText.textContent += chars[i++] || '';
                if (i >= chars.length) {
                    clearInterval(typeTimer);
                    placeBubble();
                    if (bubbleQueue.length) bubbleTimer = setTimeout(next, 1500);
                    else bubbleTimer = setTimeout(() => ui.bubble.classList.remove('show'), holdMs);
                }
            }, reduceMotion ? 0 : 24);
        };
        next();
    }

    function sparkle() {
        if (reduceMotion) return;
        for (let i = 0; i < 6; i++) {
            const s = document.createElement('span');
            s.textContent = ['✦', '✧', '⋆'][i % 3];
            s.style.setProperty('--dx', `${(Math.random() - 0.5) * 90}px`);
            s.style.setProperty('--dy', `${-30 - Math.random() * 60}px`);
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
        ui.chat.querySelector('.dc-hide').setAttribute('aria-label', t.hide);
        ui.chat.querySelector('.dc-hide').title = t.hide;
        ui.launcher.setAttribute('aria-label', t.show);
        ui.launcher.title = t.show;
        ui.canvas.setAttribute('aria-label', t.name);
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
        const bubble = document.createElement('div');
        bubble.className = 'dc-bubble';
        if (from === 'user') bubble.textContent = html;
        else bubble.innerHTML = html;    // chỉ là nội dung tĩnh do trang định nghĩa
        row.appendChild(bubble);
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
            row.appendChild(wrap);
        }
        ui.body.appendChild(row);
        ui.body.scrollTo({ top: ui.body.scrollHeight, behavior: 'smooth' });
        return row;
    }

    function runAction(type, value) {
        if (type === 'tab') {
            window.switchTab?.(value);
            document.getElementById('tab-section')?.scrollIntoView({ behavior: 'smooth' });
            if (window.innerWidth < 640) toggleChat(false);
        } else if (type === 'modal') {
            toggleChat(false);
            window.openModal?.(value);
        } else if (type === 'scroll') {
            document.querySelector(value)?.scrollIntoView({ behavior: 'smooth' });
            if (window.innerWidth < 640) toggleChat(false);
        } else if (type === 'copy') {
            window.copyText?.(value).then((ok) => addMessage(ok ? (lang() === 'en' ? 'Copied! ✅' : 'Đã sao chép! ✅') : value));
        } else if (type === 'link') {
            window.open(value, '_blank', 'noopener');
        }
    }

    function ask(text, forcedIntent) {
        const q = text.trim();
        if (!q) return;
        addMessage(q, 'user');
        const typing = addMessage('<span class="dc-typing"><i></i><i></i><i></i></span>', 'bot');
        const intent = forcedIntent || detectIntent(q);
        const ans = ANSWERS[intent][lang()];
        talkUntil = performance.now() + 1400;
        setTimeout(() => {
            typing.remove();
            addMessage(ans.text, 'bot', ans.actions || []);
        }, reduceMotion ? 50 : 650 + Math.random() * 400);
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

    function setHidden(value) {
        hidden = value;
        ui.pet.classList.toggle('is-hidden', hidden);
        ui.launcher.classList.toggle('show', hidden);
        if (hidden) toggleChat(false);
        try { localStorage.setItem('hvlong_dragon_hidden', hidden ? '1' : '0'); } catch { /* ignore */ }
    }

    // ---- Sự kiện ----
    ui.canvas.addEventListener('pointerenter', (e) => {
        hovered = true;
        if (chatOpen) return;
        if (sleeping) {
            say(T().sleepHover, 3500);
            return;
        }
        excitedUntil = performance.now() + 2800;
        // Chạy ra xa con trỏ cho vui
        const center = x + size / 2;
        dir = e.clientX < center ? 1 : -1;
        if (x <= minX() + 4) dir = 1;
        if (x >= maxX() - 4) dir = -1;
        mode = 'walk';
        modeTimer = 4;
        sparkle();
        const t = T();
        say(Math.random() < 0.7 ? t.hover : [t.hover[0], t.run[Math.floor(Math.random() * t.run.length)], t.hover[1]], 3000);
    });
    ui.canvas.addEventListener('pointerleave', () => { hovered = false; });

    const onActivate = () => {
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
    ui.canvas.addEventListener('click', onActivate);
    ui.canvas.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onActivate();
        }
    });
    ui.chat.querySelector('.dc-close').addEventListener('click', () => toggleChat(false));
    ui.chat.querySelector('.dc-hide').addEventListener('click', () => setHidden(true));
    ui.launcher.addEventListener('click', () => {
        setHidden(false);
        say(T().hover[1], 2500);
    });
    ui.form.addEventListener('submit', (e) => {
        e.preventDefault();
        ask(ui.input.value);
        ui.input.value = '';
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && chatOpen) toggleChat(false);
    });
    window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
    }, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('languagechange', updateHeader);

    resize();
    checkSleep();
    updateHeader();
    setHidden(hidden);
    setInterval(checkSleep, 30 * 1000);

    // Lời chào theo thời điểm trong ngày
    setTimeout(() => {
        if (hidden || chatOpen) return;
        if (sleeping) {
            say(T().sleepHover, 4000);
            return;
        }
        const h = new Date().getHours();
        const g = T().greet[h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'];
        say([`${g} ${T().welcomeTail}`, T().hover[1]], 3500);
    }, 3200);

    // ---- Vòng lặp hoạt ảnh ----
    const clock = new THREE.Clock();
    const lerp = THREE.MathUtils.lerp;
    const clamp = THREE.MathUtils.clamp;
    let sleepBlend = sleeping ? 1 : 0;
    let visible = true;
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; clock.getDelta(); });

    function frame() {
        if (!visible || hidden) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const now = performance.now();
        const time = clock.elapsedTime;

        // --- Di chuyển ---
        modeTimer -= dt;
        if (modeTimer <= 0 && !sleeping && !chatOpen) {
            if (mode === 'walk') {
                mode = 'idle';
                modeTimer = 2 + Math.random() * 3;
            } else {
                mode = 'walk';
                modeTimer = 4 + Math.random() * 6;
                if (Math.random() < 0.45) dir *= -1;
            }
        }
        const excited = now < excitedUntil || hovered;
        let targetSpeed = 0;
        if (!sleeping && !chatOpen && !reduceMotion) {
            if (excited) targetSpeed = window.innerWidth < 640 ? 150 : 230;
            else if (mode === 'walk') targetSpeed = window.innerWidth < 640 ? 34 : 48;
        }
        speed = lerp(speed, targetSpeed, 1 - Math.exp(-dt * (excited ? 6 : 3)));
        x += speed * dir * dt;
        if (x < minX()) { x = minX(); dir = 1; }
        if (x > maxX()) { x = maxX(); dir = -1; }
        ui.pet.style.transform = `translate3d(${x}px,0,0)`;
        if (ui.bubble.classList.contains('show')) placeBubble();

        // --- Hướng quay ---
        const moving = speed > 8;
        const targetFacing = moving ? dir * 0.95 : (chatOpen ? 0.15 : 0.12 * Math.sin(time * 0.4));
        facing = lerp(facing, targetFacing, 1 - Math.exp(-dt * 6));
        D.root.rotation.y = facing;

        // --- Pha bước chân ---
        const gait = speed / 48;
        phase += dt * (moving ? 5.5 + gait * 3.2 : 0);
        const stride = moving ? Math.min(1, speed / 40) : 0;

        sleepBlend = lerp(sleepBlend, sleeping ? 1 : 0, 1 - Math.exp(-dt * 2.5));
        const awake = 1 - sleepBlend;

        // Thở & nhún
        const breathe = Math.sin(time * (sleeping ? 1.3 : 2.2));
        const bob = Math.abs(Math.sin(phase)) * 0.07 * stride;
        D.body.position.y = bob - sleepBlend * 0.14;
        D.body.rotation.z = Math.sin(phase) * 0.07 * stride;
        D.body.rotation.x = sleepBlend * 0.12 + (moving ? 0.06 * Math.min(1, gait) : 0);
        D.torso.scale.set(1 + breathe * 0.015, 1.08 + breathe * 0.02, 0.95 + breathe * 0.015);

        // Chân
        D.legs.forEach(({ hip, foot, side }) => {
            const p = phase + (side > 0 ? Math.PI : 0);
            hip.rotation.x = Math.sin(p) * 0.55 * stride - sleepBlend * 1.0;
            foot.position.y = -0.36 + Math.max(0, Math.cos(p)) * 0.08 * stride;
            foot.rotation.x = -hip.rotation.x * 0.6;
        });

        // Tay ôm ngọc
        D.arms.forEach((arm, i) => {
            arm.rotation.x = Math.sin(phase + i * Math.PI) * 0.25 * stride + Math.sin(time * 2) * 0.04 * awake;
        });

        // Ngọc minh châu
        D.pearlGroup.position.y = 0.78 + Math.sin(time * 2.4) * 0.03 * awake - sleepBlend * 0.05;
        D.pearl.rotation.y = time * 1.2;
        D.pearlHalo.lookAt(camera.position);
        D.pearlHalo.scale.setScalar(1 + Math.sin(time * 3) * 0.12);
        D.pearlLight.intensity = 1.2 + Math.sin(time * 3) * 0.4;
        D.pearl.material.emissiveIntensity = 0.5 + Math.sin(time * 3) * 0.2;

        // Cánh
        const flapSpeed = excited ? 16 : moving ? 7 : 2.4;
        const flapAmp = excited ? 0.75 : moving ? 0.35 : 0.18;
        D.wings.forEach(({ pivot, side }) => {
            const flap = Math.sin(time * flapSpeed) * flapAmp * awake;
            pivot.rotation.y = side * (-0.55 + flap * 0.6) * (1 - sleepBlend * 0.4) - side * sleepBlend * 0.5;
            pivot.rotation.z = side * (0.25 + flap) * awake + side * sleepBlend * -0.3;
            pivot.rotation.x = -0.15 - sleepBlend * 0.2;
        });

        // Đuôi uốn lượn
        const tailAmp = (excited ? 0.12 : moving ? 0.07 : 0.05) * (1 - sleepBlend * 0.6);
        const tailSpeed = excited ? 9 : sleeping ? 1.2 : 3;
        let lastPos = null;
        D.tailSegs.forEach((seg) => {
            const t = seg.userData.t;
            const b = seg.userData.base;
            seg.position.set(
                b.x + Math.sin(time * tailSpeed - t * 4) * tailAmp * t * 2.4,
                b.y + Math.sin(time * tailSpeed * 0.7 - t * 3) * 0.03 * t - sleepBlend * 0.12 * t,
                b.z + sleepBlend * t * 0.25
            );
            lastPos = seg.position;
        });
        D.tailTip.position.set(lastPos.x + 0.02, lastPos.y + 0.13, lastPos.z);
        D.tailTip.rotation.z = Math.sin(time * tailSpeed) * 0.25;
        D.tailTip.scale.setScalar(1.15 + Math.sin(time * 8) * 0.06);

        // Đầu nhìn theo chuột
        const rect = ui.canvas.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.3;
        const lookY = clamp((pointer.x - cx) / (window.innerWidth * 0.5), -1, 1) * 0.6;
        const lookX = clamp((pointer.y - cy) / (window.innerHeight * 0.6), -1, 1) * 0.35;
        const headYaw = (lookY - facing * 0.6) * awake;
        D.head.rotation.y = lerp(D.head.rotation.y, clamp(headYaw, -0.7, 0.7), 1 - Math.exp(-dt * 5));
        D.head.rotation.x = lerp(D.head.rotation.x, lookX * awake + sleepBlend * 0.42, 1 - Math.exp(-dt * 5));
        D.head.rotation.z = Math.sin(time * 1.5) * 0.04 * awake + sleepBlend * 0.18 + Math.sin(phase) * 0.05 * stride;
        D.neck.position.y = 1.28 + breathe * 0.01 + bob * 0.3;

        // Mắt: đồng tử theo chuột, chớp mắt, ngủ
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
            blinkTimer = 2.2 + Math.random() * 3.5;
        }
        blinkT = Math.max(0, blinkT - dt);
        const blink = blinkT > 0 ? Math.sin((blinkT / 0.16) * Math.PI) : 0;
        const lidClose = Math.max(sleepBlend, blink, excited ? 0.15 : 0);
        D.eyes.forEach(({ lid }) => { lid.rotation.x = lerp(-0.35, 1.5, lidClose); });

        // Miệng nói
        const talking = now < talkUntil && !sleeping;
        D.mouthOpen.scale.y = talking ? 0.35 + Math.abs(Math.sin(time * 18)) * 0.6 : lerp(D.mouthOpen.scale.y, 0.05, 0.2);

        // Râu & bờm bay theo gió
        D.whiskers.forEach(({ w, side }) => {
            w.rotation.z = side * Math.sin(time * 2.6 + side) * 0.12 - side * sleepBlend * 0.3;
            w.rotation.y = side * (Math.sin(time * 1.8) * 0.12 + (moving ? 0.25 * Math.min(1, gait) : 0));
        });
        D.crest.rotation.x = Math.sin(time * 3) * 0.05 + (moving ? -0.08 : 0);

        // Bóng đổ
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
