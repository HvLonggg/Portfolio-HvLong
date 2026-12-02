// ==========================================
// 1. VIEW COUNTER - BỘ ĐẾM LƯỢT MỞ TRANG TOÀN CỤC
// ==========================================
const counterElement = document.getElementById('visit-count');
const COUNTER_ENDPOINT = 'https://abacus.jasoncameron.dev/hit/hvlong-portfolio-20260829-4e2817b4/home-page-v2';
let currentViewCount = null;

async function initializeViewCounter() {
    try {
        // Mỗi lần trang được mở, API tăng bộ đếm dùng chung lên 1.
        const response = await fetch(COUNTER_ENDPOINT, { cache: 'no-store' });
        if (!response.ok) throw new Error(`Counter API: ${response.status}`);

        const result = await response.json();
        const viewCount = Number(result.value);
        if (!Number.isFinite(viewCount)) throw new Error('Giá trị bộ đếm không hợp lệ');

        currentViewCount = viewCount;
        const locale = window.i18n?.language === 'en' ? 'en-US' : 'vi-VN';
        counterElement.innerText = viewCount.toLocaleString(locale);
    } catch (error) {
        console.error('Không thể tải bộ đếm lượt truy cập:', error);
        counterElement.innerText = '—';
        counterElement.closest('.view-counter-box')?.setAttribute(
            'title',
            window.i18n?.t('counter_unavailable') || 'Không thể kết nối máy chủ bộ đếm'
        );
    }
}

// Khởi tạo bộ đếm khi trang load
document.addEventListener('DOMContentLoaded', initializeViewCounter);

// Gõ đoạn giới thiệu từng ký tự một lần sau mỗi lần mở trang.
let heroTypewriterRun = 0;

async function initializeHeroTypewriter() {
    const runId = ++heroTypewriterRun;
    const intro = document.getElementById('hero-intro');
    if (!intro) return;

    const fullText = window.i18n?.t('hero_intro') || intro.textContent.trim();
    const characters = Array.from(fullText);

    // Dành sẵn chiều cao cho cả hai ngôn ngữ để avatar không dịch chuyển khi gõ.
    const languageTexts = window.i18n
        ? [window.i18n.tFor('vi', 'hero_intro'), window.i18n.tFor('en', 'hero_intro')]
        : [fullText];
    intro.style.minHeight = '0px';
    const reservedHeight = Math.max(...languageTexts.map((text) => {
        intro.textContent = text;
        return intro.scrollHeight;
    }));
    intro.style.minHeight = `${reservedHeight}px`;
    intro.setAttribute('aria-label', fullText);
    intro.textContent = '';
    intro.classList.add('is-typing');

    if (document.fonts?.ready) await document.fonts.ready;
    if (runId !== heroTypewriterRun) return;
    await new Promise((resolve) => setTimeout(resolve, 350));

    for (const character of characters) {
        if (runId !== heroTypewriterRun) return;
        intro.textContent += character;

        const delay = /[.!?]/.test(character)
            ? 130
            : /[,;:]/.test(character)
                ? 70
                : character === ' '
                    ? 10
                    : 22;

        await new Promise((resolve) => setTimeout(resolve, delay));
    }

    intro.classList.remove('is-typing');
}

window.addEventListener('languagechange', initializeHeroTypewriter);

// Phóng ảnh dự án theo đúng vị trí con trỏ trên thiết bị có chuột.
function initializeProjectImageZoom() {
    document.querySelectorAll('.card-img-wrap').forEach((imageWrap) => {
        const projectImage = imageWrap.querySelector('img');

        imageWrap.setAttribute('role', 'button');
        imageWrap.setAttribute('tabindex', '0');
        imageWrap.setAttribute('aria-label', window.i18n?.t('zoom_project') || 'Phóng to ảnh dự án');

        imageWrap.addEventListener('pointermove', (event) => {
            if (event.pointerType !== 'mouse') return;

            const bounds = imageWrap.getBoundingClientRect();
            const zoomX = ((event.clientX - bounds.left) / bounds.width) * 100;
            const zoomY = ((event.clientY - bounds.top) / bounds.height) * 100;

            imageWrap.style.setProperty('--zoom-x', `${zoomX}%`);
            imageWrap.style.setProperty('--zoom-y', `${zoomY}%`);
        });

        imageWrap.addEventListener('pointerleave', () => {
            imageWrap.style.setProperty('--zoom-x', '50%');
            imageWrap.style.setProperty('--zoom-y', '50%');
        });

        const openProjectGallery = () => {
            const key = imageWrap.closest('[data-project]')?.dataset.project;
            const item = key && data[key];
            if (item?.images?.length) {
                const localized = window.i18n?.localizeItem(key, item) || item;
                openLightbox(item.images, 0, localized.title);
            } else {
                showImageFullscreen(projectImage);
            }
        };

        imageWrap.addEventListener('click', openProjectGallery);

        imageWrap.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openProjectGallery();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', initializeProjectImageZoom);

// ==========================================
// 2. AVATAR FLIP 3D LOGIC
// ==========================================
const avatarContainer = document.getElementById('avatarContainer');
let avatarTimer = null;

function toggleAvatar() {
    const isFlipped = avatarContainer.classList.contains('flipped');
    
    if (isFlipped) {
        // Nếu đang lật (đang ở mặt sau), lật lại ngay lập tức
        avatarContainer.classList.remove('flipped');
        avatarContainer.setAttribute('aria-pressed', 'false');
        if (avatarTimer) clearTimeout(avatarTimer);
    } else {
        // Nếu chưa lật (ở mặt trước), lật sang mặt sau
        avatarContainer.classList.add('flipped');
        avatarContainer.setAttribute('aria-pressed', 'true');
        
        // Đặt timer 8 giây để tự động lật lại
        if (avatarTimer) clearTimeout(avatarTimer);
        avatarTimer = setTimeout(() => {
            avatarContainer.classList.remove('flipped');
            avatarContainer.setAttribute('aria-pressed', 'false');
        }, 8000); // 8000ms = 8s
    }
}

avatarContainer?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleAvatar();
});

// ==========================================
// 3. DỮ LIỆU DỰ ÁN & HOẠT ĐỘNG
// ==========================================
const data = {
    'snack': {
        category: 'project',
        title: 'Snack Sales Fullstack',
        images: ['./images/image copy.png', 'https://images.unsplash.com/photo-1599599810694-b5b37304c041', 'https://images.unsplash.com/photo-1542838132-92c53300491e'],
        desc: 'Website bán đồ ăn vặt bằng Java Spring Boot. Hệ thống hoàn chỉnh cho phép người dùng đặt hàng và admin quản lý.',
        tech: ['Java 17', 'Spring Boot', 'MySQL', 'Thymeleaf', 'Hibernate'],
        features: ['Đăng nhập/Đăng ký phân quyền.', 'Giỏ hàng, thanh toán COD.', 'Admin Dashboard thống kê.'],
        result: 'Triển khai thành công trên Heroku.',
        link: 'https://github.com/HvLonggg/Springboot-website'
    },
    'huyhoang': {
        category: 'project',
        title: 'Website Du học Đài Loan – Công ty Du học Huy Hoàng',
        images: ['./images/Home_DuhocTaiWan.jpg', './images/Page_DuhocTaiWan.jpg', './images/Page2_DuhocTaiWan.jpg', './images/Page3_DuhocTaiWan.jpg'],
        desc: 'Dự án thực tế cho Công ty Du học Huy Hoàng: website tuyển sinh du học Đài Loan giúp tối ưu tuyển dụng ứng viên qua kênh online, cung cấp đầy đủ thông tin chương trình, trường học, học bổng và giúp công ty tiếp cận nhanh hơn tới ứng viên tiềm năng. Đi kèm hệ thống quản lý hồ sơ tập trung cho đội ngũ tư vấn.',
        tech: ['ReactJS', 'Spring Boot', 'SQL Server', 'Elasticsearch'],
        features: ['Trình bày rõ ràng thông tin chương trình, trường và học bổng du học Đài Loan.', 'Kênh liên hệ nhanh giúp ứng viên kết nối với tư vấn viên.', 'Quản lý hồ sơ du học sinh tập trung, theo dõi trạng thái từng hồ sơ.', 'Tìm kiếm nhanh bằng Elasticsearch, export báo cáo PDF/Excel.'],
        result: 'Tăng khả năng tiếp cận ứng viên qua website và giảm 30% thời gian xử lý hồ sơ.',
        link: 'https://github.com/HvLonggg/Website-HuyHoang-Academy'
    },
    'ai-vision': {
        category: 'project',
        title: 'AI Vision OCR – Trích xuất văn bản từ thẻ',
        images: ['./images/Computer vision.jpg', './images/Computer vision1.jpg', './images/Computer vision2.jpg'],
        desc: 'Hệ thống trích xuất văn bản tự động từ thẻ (thẻ sinh viên, card) bằng Computer Vision: phát hiện vùng chữ trên thẻ, nhận dạng OCR tiếng Việt và trả về dữ liệu có cấu trúc, thay cho việc nhập tay thông tin.',
        tech: ['Python', 'OpenCV', 'Tesseract OCR', 'Flask'],
        features: ['Phát hiện và cắt chính xác các vùng văn bản trên thẻ.', 'Tiền xử lý ảnh giúp OCR tiếng Việt rõ nét, ít sai.', 'API trả kết quả dạng JSON, dễ tích hợp vào hệ thống khác.'],
        result: 'Độ chính xác >90% với thẻ EAUT.',
        link: null
    },
    'smartattendance': {
        category: 'project',
        title: 'SmartAttendanceAI – Hệ thống định danh sinh viên thông minh',
        images: ['./images/imgSmartAttendance1.png', './images/imgSmartAttendance7.png', './images/imgSmartAttendance2.png', './images/imgSmartAttendance3.png', './images/imgSmartAttendance4.png', './images/imgSmartAttendance5.png', './images/imgSmartAttendance6.png'],
        desc: 'Đồ án tốt nghiệp: điểm danh sinh viên tự động bằng nhận diện khuôn mặt qua webcam, thay cho gọi tên hay quét thẻ, hạn chế điểm danh hộ và giúp quản lý chuyên cần minh bạch theo thời gian thực.',
        tech: ['Python', 'YOLOv8', 'FaceNet', 'OpenCV', 'FastAPI', 'ReactJS', 'SQL Server'],
        features: [
            'YOLOv8 phát hiện khuôn mặt, FaceNet trích xuất embedding và so khớp bằng Cosine Similarity.',
            'Thêm sinh viên mới chỉ cần đăng ký khuôn mặt, không phải huấn luyện lại mô hình.',
            'Sinh viên kiểm tra Face ID ngay trên hệ thống; giảng viên theo dõi và chỉnh sửa điểm danh khi cần.',
            'Phân quyền Admin – Giảng viên – Sinh viên, dashboard thống kê và lưu kết quả vào SQL Server.'
        ],
        result: 'Phát hiện khuôn mặt chính xác ~95%, mỗi lượt nhận diện chỉ 1–2.5 giây trên CPU phổ thông, không cần GPU rời.',
        link: 'https://github.com/HvLonggg/SmartAttendanceAI'
    },
    'familymeal': {
        category: 'project',
        title: 'Family Meal Recommendation (Bếp Việt)',
        images: ['./images/imgFamilyMeal1.jpg', './images/imgFamilyMeal2.jpg', './images/imgFamilyMeal3.jpg', './images/imgFamilyMeal4.jpg', './images/imgFamilyMeal5.jpg', './images/imgFamilyMeal6.jpg', './images/imgFamilyMeal7.jpg'],
        desc: 'Ứng dụng web full-stack gợi ý món ăn Việt và lên kế hoạch bữa cơm gia đình theo tuần, giúp giảm thời gian băn khoăn "hôm nay ăn gì" và tự động điều chỉnh nguyên liệu theo số người ăn.',
        tech: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'RAG (BM25 + Gemini Embedding)', 'Docker'],
        features: [
            'Trợ lý AI Bếp Việt: hiểu câu hỏi tiếng Việt (có/không dấu) bằng mô hình phân loại 69 ý định, phản hồi chưa tới 1ms.',
            'RAG lai BM25 + vector Gemini tra cứu kho công thức, trả lời kèm trích dẫn nguồn và ghi nhớ ngữ cảnh hội thoại.',
            'Hướng dẫn nấu ăn từng bước bằng giọng nói AI, rảnh tay khi vào bếp.',
            'Gợi ý mâm cơm, lên thực đơn tuần, chế độ dinh dưỡng và lịch ăn chay.',
            'Đăng nhập Google và khôi phục mật khẩu bằng OTP.'
        ],
        result: 'Biến việc lên thực đơn gia đình từ cảm tính thành có kế hoạch: món ăn đa dạng, cân đối dinh dưỡng, nguyên liệu chuẩn bị đúng nhu cầu và luôn có trợ lý AI hỗ trợ khi vào bếp.',
        link: 'https://github.com/HvLonggg/Family-Meal-Recommendation'
    },
    'eduquiz': {
        category: 'project',
        title: 'EduQuiz',
        images: ['./images/imgEduQuiz1.jpg', './images/imgEduQuiz2.jpg', './images/imgEduQuiz3.jpg', './images/imgEduQuiz4.jpg', './images/imgEduQuiz5.jpg'],
        desc: 'Nền tảng học tập trực tuyến tổ chức theo học phần, kết hợp flashcard và đề thi trắc nghiệm, hỗ trợ học bài trên lớp, ôn thi, ôn chứng chỉ và cho phép người dùng tự soạn tài liệu học cá nhân.',
        tech: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker'],
        features: ['Học theo học phần: nội dung tổ chức theo từng học phần, bám sát lộ trình môn học.', 'Nhiều chế độ học: Flashcard, Learn, Test, Match, lặp lại ngắt quãng.', 'Chế độ chơi game ôn luyện bài học, tăng hứng thú khi ôn tập.', 'Luyện nghe - viết (dictation) để rèn kỹ năng nghe và chính tả.', 'Đề thi trắc nghiệm có giới hạn thời gian, chấm điểm và lời giải.', 'Trang quản trị: quản lý người dùng, vai trò, kiểm duyệt và audit log.'],
        result: 'Hỗ trợ ôn thi, ôn chứng chỉ hiệu quả hơn nhờ học qua flashcard, trò chơi ôn luyện và tự tạo tài liệu học riêng.',
        link: 'https://github.com/HvLonggg/EduQuiz'
    },
    'thpt': {
        category: 'timeline',
        title: 'Quá trình rèn luyện tại THPT Kim Xuyên',
        images: ['./images/THPT KIM XUYEN.jpg', './images/THPT KIM XUYEN2.jpg', './images/THPT KIM XUYEN3.jpg', './images/THPT KIM XUYEN4.jpg'],
        desc: 'Là học sinh năng động, tích cực tham gia các hoạt động phong trào của trường và lớp. Luôn có ý thức rèn luyện đạo đức, chấp hành tốt nội quy, giữ tinh thần học tập nghiêm túc và chủ động hoàn thiện bản thân.',
        tech: ['Kết quả học đạt mức : Khá/giỏi.', 'Hạnh kiểm Tốt 3 năm liên.'],
        features: ['Tích cực tham gia các hoạt động văn nghệ, thể thao, hoạt động ngoại khóa, xã hội.'],
        result: 'Hình thành nền tảng vững chắc về kỷ luật và kỹ năng mềm.',
        link: null
    },
    'eaut': {
        category: 'timeline',
        title: 'Học tập & tốt nghiệp Đại học Công nghệ Đông Á (2022 – 08/2026)',
        images: ['./images/imgCNDA.jpg', './images/imgEAUT8.jpg', './images/imgEAUT10.jpg', './images/imgEAUT11.jpg', './images/imgEAUT9.jpg', './images/imgCNDA1.jpg'],
        desc: 'Là sinh viên chuyên ngành Công nghệ Thông tin, luôn nghiêm túc trong học tập, rèn luyện ý thức kỷ luật tốt và chấp hành nội quy nhà trường. Bên cạnh đó, tôi là sinh viên năng động, tích cực tham gia tổ chức các hoạt động, sự kiện của trường và khoa, đồng thời năng nổ tham gia các cuộc thi nghiên cứu khoa học và đạt được thành tích tốt, qua đó nâng cao tinh thần trách nhiệm, kỹ năng làm việc nhóm và tư duy nghiên cứu.',
        tech: ['GPA Tích lũy: 2.95/4.0.', 'Điểm rèn luyện: tốt/xuất sắc', 'Bí thư chi đoàn lớp hành chính/Đoàn trường ', 'Thành viên CLB Lập trình.', 'Thành viên CLB kỹ năng mềm', 'Thành viên CLB Hướng nghiệp hợp tác doanh nghiệp.'],
        features: ['Bảo vệ đồ án tốt nghiệp "Hệ thống giám sát và định danh sinh viên thông minh ứng dụng YOLO" (06/2026).', 'Nhận chứng nhận tình nguyện viên hỗ trợ Đại hội đại biểu toàn quốc Hội LHTN Việt Nam lần thứ IX (12/2024).', 'Đoàn viên có thành tích rèn luyện tốt năm học 2023-2024.', 'Tham gia nghiên cứu khoa học và đạt giải (SV.Startup, VietFuture, Smart Data Challenge 2025).'],
        result: 'Hoàn thiện nền tảng kiến thức chuyên ngành với kết quả học tập và điểm rèn luyện tốt, tích cực tham gia các hoạt động và cuộc thi đạt thành tích cao, tốt nghiệp ngành Công nghệ Thông tin tháng 08/2026 và tiếp tục phát triển theo hướng Software Engineering & AI.',
        link: null
    },
    'intern_huyhoang': {
        category: 'work',
        title: 'Thực tập sinh & Kỹ sư lập trình - Du học Huy Hoàng',
        images: ['./images/Home_DuhocTaiWan.jpg', './images/Page_DuhocTaiWan.jpg', './images/Page2_DuhocTaiWan.jpg', './images/Page3_DuhocTaiWan.jpg'],
        desc: 'Bắt đầu với vai trò thực tập sinh và tiếp tục là kỹ sư lập trình tại Công ty Du học Huy Hoàng. Phụ trách phát triển website tuyển sinh du học Đài Loan và quản lý hệ thống cơ sở dữ liệu học viên.',
        tech: ['Tech Stack: ReactJS, HTML5, CSS3, JavaScript, TypeScript, NodeJS.', 'Database & Tools: SQL Server, Draw.io.'],
        features: ['Thiết kế giao diện Website với các yếu tố 3D Interactive.', 'Phân tích yêu cầu sản phẩm & Thiết kế cấu trúc CSDL.', 'Quản lý, bảo trì và bảo mật dữ liệu người dùng (Học viên).'],
        result: 'Áp dụng thành công kiến thức Fullstack vào dự án thực tế, tối ưu hóa quy trình quản lý dữ liệu.',
        link: null
    },
    'orit': {
        category: 'work',
        title: 'Kỹ sư lập trình - Công ty Cổ phần Đầu tư Orit',
        images: ['./images/imgOrit1.jpg'],
        desc: 'Tham gia chuyển đổi số hoạt động sản xuất cho Nhà máy Nhựa Đại Việt Ninh Bình: số hóa việc ghi nhận dữ liệu sản xuất lên phần mềm, giúp ban quản lý theo dõi tập trung và nắm bắt tức thời tình trạng từng công đoạn, thay cho ghi chép thủ công rời rạc.',
        tech: ['Tech Stack: JavaScript, Next.js, SQL Server, Google OR-Tools.', 'Vai trò: Kỹ sư lập trình – phát triển module & tài liệu dự án.'],
        features: [
            'Phát triển các module quản lý sản xuất: ghi nhận sản lượng, tiến độ và dữ liệu vận hành theo từng công đoạn.',
            'Xây dựng module phân bổ kế hoạch sản xuất tự động, dùng thuật toán OR-Tools tối ưu việc phân công đơn hàng đến từng máy.',
            'Phối hợp cùng FPT IS làm việc với khách hàng EVN trong dự án phần mềm nền nội bộ thu thập dữ liệu hiện trường.',
            'Phụ trách viết tài liệu quy trình nghiệp vụ, kế hoạch kiểm thử (test plan), tài liệu triển khai và bàn giao cho dự án.'
        ],
        result: 'Góp phần đưa dữ liệu sản xuất từ giấy tờ lên hệ thống tập trung, rút ngắn thời gian lập kế hoạch và tăng hiệu suất sử dụng máy; đồng thời tích lũy kinh nghiệm làm việc trực tiếp với khách hàng doanh nghiệp lớn.',
        link: null
    },
    'vinai': {
        category: 'work',
        title: 'AI in Action – Chương trình Đào tạo Nhân tài AI thực chiến Tập đoàn Vingroup',
        images: ['./images/imgVinAI3.png', './images/imgVinAI1.jpg', './images/imgVinAI2.jpg'],
        desc: 'Được tuyển chọn vào chương trình đào tạo Nhân tài AI thực chiến của Tập đoàn Vingroup, học tập tại VinUniversity. Chương trình gắn liền đào tạo với bài toán thật của doanh nghiệp, tập trung vào dữ liệu và AI cho xe tự hành của VinFast.',
        tech: ['Vai trò: Học viên chương trình & Thực tập sinh dự án ADAS – VinFast.', 'Đơn vị đào tạo: VinUniversity – Tập đoàn Vingroup.', 'Lĩnh vực: Computer Vision, dữ liệu cho xe tự hành, hệ thống hỗ trợ lái nâng cao (ADAS).'],
        features: [
            'Nghiên cứu, xử lý và phân tích dữ liệu phục vụ bài toán xe tự hành của VinFast.',
            'Thực tập tại dự án nghiên cứu và phát triển công nghệ hỗ trợ lái nâng cao (ADAS) và xe tự hành của VinFast.'
        ],
        result: 'Tiếp cận quy trình phát triển AI chuẩn doanh nghiệp, áp dụng trực tiếp vào bài toán công nghệ cốt lõi của ngành ô tô thông minh.',
        link: null
    },
    'doanhoi': {
        category: 'timeline',
        title: 'Đại hội Đoàn Toàn quốc',
        images: ['./images/imgDHDBTQ.jpg', './images/imgDHDBTQ(1).jpg', './images/imgDHDBTQ2.jpg'],
        desc: 'Vinh dự là đại biểu sinh viên tham dự đại hội, giao lưu và học hỏi từ các tấm gương thanh niên tiêu biểu.',
        tech: ['Giao lưu, networking.'],
        features: ['Đóng góp ý kiến về chuyển đổi số.'],
        result: 'Mở rộng mối quan hệ và tầm nhìn.',
        link: null
    },
    'pccc': {
        category: 'timeline',
        title: 'Học tập trải nghiệm PCCC',
        images: ['./images/imgSkPCCC.jpg', './images/imgSkPCCC1.jpg', './images/imgSkPCCC2.jpg'],
        desc: 'Tham gia buổi học trải nghiệm phòng cháy chữa cháy tại Cục cảnh sát PCCC & CNCH, nắm vững kỹ năng an toàn cơ bản.',
        tech: ['Phòng cháy cơ bản.', 'Cứu sơ cấp người bị ngạt khí độc.', 'Sử dụng bình chữa cháy.'],
        features: ['Thực hành chữa cháy.', 'Kỹ năng thoát hiểm an toàn.'],
        result: 'Nâng cao ý thức an toàn và kỹ năng xử lý tình huống khẩn cấp.',
        link: null
    },
    'hoicho': {
        category: 'timeline',
        title: 'Tình nguyện viên hỗ trợ Hội Chợ Xuân Chùa Định Quán 2025',
        images: ['./images/imgSkHoicho.jpg', './images/imgSkHoicho1.jpg', './images/imgSkHoicho2.jpg'],
        desc: 'Tham gia hỗ trợ công tác tổ chức Hội Chợ Xuân Chùa Định Quán 2025, góp phần chuẩn bị không gian, trưng bày các hoạt động mang bản sắc văn hóa và hỗ trợ các hoạt động cộng đồng trong khuôn khổ sự kiện.',
        tech: ['Kỹ năng tổ chức và hỗ trợ sự kiện', 'Kỹ năng giao tiếp và làm việc nhóm'],
        features: ['Hỗ trợ công tác chuẩn bị, điều phối và hướng dẫn người tham gia', 'Tham gia các hoạt động văn hóa và sinh hoạt cộng đồng'],
        result: 'Nâng cao tinh thần trách nhiệm, ý thức cộng đồng và kỹ năng tổ chức sự kiện thực tế.',
        link: null
    },
    'cuocthi': {
        category: 'timeline',
        title: 'Tham gia cuộc thi nghiên cứu khoa học "VietFuture"',
        images: ['./images/imgCNDA1.jpg'],
        desc: 'Tham gia cuộc thi nghiên cứu khoa học VietFuture với vai trò xây dựng ý tưởng, nghiên cứu giải pháp và phát triển sản phẩm theo định hướng đổi mới sáng tạo, ứng dụng công nghệ vào giải quyết các bài toán thực tiễn.',
        tech: ['Nghiên cứu và phân tích vấn đề', 'Ứng dụng công nghệ giải quyết vấn đề nhức nhối', 'Kỹ năng thuyết trình và trình bày dự án'],
        features: ['Xây dựng ý tưởng và đề tài nghiên cứu', 'Phát triển sản phẩm và trình bày kết quả trước hội đồng'],
        result: 'Lọt vào vòng trung kết, dự án đạt Top 4 về tính ứng dụng và đổi mới sáng tạo.',
        link: null
    }
};

window.portfolioData = data;

// ==========================================
// 3B. MOBILE NAV MENU
// ==========================================
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');

function toggleMobileNav() {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

function closeMobileNav() {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
}

document.addEventListener('click', (event) => {
    if (!navLinks.classList.contains('open')) return;
    if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
    closeMobileNav();
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMobileNav();
});

// ==========================================
// 4. TAB SWITCHING
// ==========================================
const TAB_ORDER = ['projects', 'skills', 'journey'];

function switchTab(tabId) {
    const panel = document.getElementById(tabId);
    if (!panel) return;
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
    });
    panel.classList.add('active');

    const btn = document.querySelectorAll('.tab-btn')[TAB_ORDER.indexOf(tabId)];
    if (btn) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
    }
    // Panel mới hiển thị: các phần tử fade-reveal bên trong cần được hiện ngay.
    panel.querySelectorAll('.fade-reveal').forEach(el => el.classList.add('visible'));
    moveTabIndicator();
}

function moveTabIndicator() {
    const indicator = document.getElementById('tabIndicator');
    const active = document.querySelector('.tab-btn.active');
    if (!indicator || !active) return;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
}

window.addEventListener('resize', moveTabIndicator);
window.addEventListener('load', moveTabIndicator);
window.addEventListener('languagechange', () => requestAnimationFrame(moveTabIndicator));
document.fonts?.ready.then(moveTabIndicator);

// ==========================================
// 5. TOGGLE PROJECTS (XEM THÊM/THU GỌN)
// ==========================================
function toggleProjects() {
    const extraSection = document.getElementById('extra-projects');
    const btn = document.getElementById('toggleBtn');
    extraSection.classList.toggle('open');
    btn.classList.toggle('active');
    btn.innerHTML = extraSection.classList.contains('open') 
        ? `${window.i18n?.t('collapse') || 'Thu gọn'} <i class="fas fa-chevron-down"></i>` 
        : `${window.i18n?.t('show_more') || 'Xem thêm dự án'} <i class="fas fa-chevron-down"></i>`;
}

// ==========================================
// 6. INFINITE SLIDER
// ==========================================
const track = document.getElementById('track');
const originalItems = Array.from(track.children);

// Clone các item để tạo hiệu ứng vòng lặp vô tận
originalItems.forEach(item => {
    track.appendChild(item.cloneNode(true));
});

const sliderContainer = document.getElementById('slider-container');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let scrollPos = 0;
const baseSpeed = reduceMotion ? 0 : 0.55;   // px / frame (60fps)
let autoDirection = -1;
let velocity = -baseSpeed;                    // vận tốc hiện tại
let nudgeRemaining = 0;                       // quãng đường còn lại khi bấm mũi tên
let sliderHovered = false;
let sliderPauseUntil = 0;
let lastSliderTime = performance.now();
const drag = { active: false, moved: false, startX: 0, lastX: 0, lastT: 0, v: 0, pointerId: null };

function sliderCycleWidth() {
    const first = track.children[0];
    const clone = track.children[originalItems.length];
    return first && clone ? clone.offsetLeft - first.offsetLeft : 0;
}

function wrapSlider() {
    const cycle = sliderCycleWidth();
    if (!cycle) return;
    while (scrollPos <= -cycle) scrollPos += cycle;
    while (scrollPos > 0) scrollPos -= cycle;
}

function animateSlider(now) {
    const dt = Math.min((now - lastSliderTime) / 16.667, 3);
    lastSliderTime = now;

    if (!drag.active) {
        if (Math.abs(nudgeRemaining) > 0.5) {
            // Trượt mượt đúng từng thẻ (easing theo quãng còn lại).
            const step = nudgeRemaining * (1 - Math.pow(0.82, dt));
            scrollPos += step;
            nudgeRemaining -= step;
            velocity = 0;
        } else {
            nudgeRemaining = 0;
            const paused = sliderHovered || now < sliderPauseUntil;
            const target = paused ? 0 : autoDirection * baseSpeed;
            velocity += (target - velocity) * 0.06 * dt;
            scrollPos += velocity * dt;
        }
    }

    wrapSlider();
    track.style.transform = `translate3d(${scrollPos}px,0,0)`;
    updateSliderDots();
    requestAnimationFrame(animateSlider);
}

const sliderStep = () => (sliderCycleWidth() / originalItems.length) || 322;

function boostSpeed(direction) {
    const step = sliderStep();
    // Căn về mép thẻ gần nhất rồi trượt thêm 1 thẻ theo hướng bấm.
    const pos = -(scrollPos + nudgeRemaining);
    const idx = direction < 0 ? Math.floor(pos / step + 0.05) + 1 : Math.ceil(pos / step - 0.05) - 1;
    nudgeRemaining += -(idx * step - pos);
    autoDirection = direction > 0 ? 1 : -1;
    sliderPauseUntil = performance.now() + 3500;
}

// Chấm chỉ vị trí (hiển thị trên mobile)
const sliderDots = document.getElementById('sliderDots');
if (sliderDots) {
    originalItems.forEach(() => sliderDots.appendChild(document.createElement('i')));
}
let lastDot = -1;
function updateSliderDots() {
    if (!sliderDots) return;
    const n = originalItems.length;
    const idx = ((Math.round(-scrollPos / sliderStep()) % n) + n) % n;
    if (idx === lastDot) return;
    lastDot = idx;
    [...sliderDots.children].forEach((d, i) => d.classList.toggle('active', i === idx));
}

// Máy tính: giữ chuột trên slider ~3 giây thì mới tạm dừng.
let sliderHoverTimer = null;
track.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(sliderHoverTimer);
    sliderHoverTimer = setTimeout(() => { sliderHovered = true; }, 3000);
});
track.addEventListener('pointerleave', () => {
    clearTimeout(sliderHoverTimer);
    sliderHovered = false;
});

// Cảm ứng: chạm vào ảnh/thẻ (không phải nút) để trượt sang thẻ kế tiếp.
track.addEventListener('click', (e) => {
    if (drag.lastType === 'mouse' || e.target.closest('button, a')) return;
    boostSpeed(-1);
});

sliderContainer.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.slider-arrow') || e.button !== 0) return;
    drag.active = true;
    drag.moved = false;
    drag.startX = drag.lastX = e.clientX;
    drag.lastT = performance.now();
    drag.v = 0;
    drag.pointerId = e.pointerId;
    drag.lastType = e.pointerType;
    drag.startPos = scrollPos + nudgeRemaining;
    nudgeRemaining = 0;
});

window.addEventListener('pointermove', (e) => {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    const dx = e.clientX - drag.lastX;
    if (!drag.moved && Math.abs(e.clientX - drag.startX) > 6) {
        drag.moved = true;
        sliderContainer.classList.add('dragging');
        sliderContainer.setPointerCapture?.(e.pointerId);
    }
    if (!drag.moved) return;
    const now = performance.now();
    scrollPos += dx;
    drag.v = dx / Math.max(1, (now - drag.lastT) / 16.667);
    drag.lastX = e.clientX;
    drag.lastT = now;
});

function endSliderDrag() {
    if (!drag.active) return;
    drag.active = false;
    sliderContainer.classList.remove('dragging');
    if (!drag.moved) return;
    if (drag.lastType === 'mouse') {
        // Chuột: quán tính sau khi thả, rồi trở lại tốc độ tự chạy.
        velocity = Math.max(-40, Math.min(40, drag.v));
        if (Math.abs(drag.v) > 1) autoDirection = drag.v > 0 ? 1 : -1;
        return;
    }
    // Cảm ứng: căn mượt vào thẻ theo hướng vuốt.
    const step = sliderStep();
    const pos = -scrollPos;
    const swipedForward = (scrollPos - drag.startPos) < 0 || drag.v < -2;
    const fast = Math.abs(drag.v) > 18 ? 1 : 0;
    const idx = swipedForward ? Math.ceil(pos / step) + fast : Math.floor(pos / step) - fast;
    nudgeRemaining = -(idx * step - pos);
    velocity = 0;
    sliderPauseUntil = performance.now() + 3500;
}
window.addEventListener('pointerup', endSliderDrag);
window.addEventListener('pointercancel', endSliderDrag);

// Ngăn click "Xem chi tiết" khi người dùng vừa kéo slider.
sliderContainer.addEventListener('click', (e) => {
    if (drag.moved) {
        e.stopPropagation();
        e.preventDefault();
        drag.moved = false;
    }
}, true);

requestAnimationFrame(animateSlider);

// ==========================================
// 7. MODAL LOGIC
// ==========================================
const modal = document.getElementById('detailModal');
const mainImg = document.getElementById('m-img');
const galleryDiv = document.getElementById('m-gallery');
const modalImgWrap = document.getElementById('modalImgWrap');

const hTech = document.getElementById('header-tech');
const hFeatures = document.getElementById('header-features');
const hResult = document.getElementById('header-result');
let activeModalKey = null;
let lastFocusedBeforeModal = null;
const modalGallery = { key: null, images: [], index: 0, title: '' };

function openModal(key) {
    const item = window.i18n?.localizeItem(key, data[key]) || data[key];
    if (!item) return;
    activeModalKey = key;
    
    document.getElementById('m-title').innerText = item.title;
    document.getElementById('m-desc').innerHTML = item.desc;

    // Điều chỉnh tiêu đề dựa trên loại
    if (item.category === 'work') {
        hTech.innerText = window.i18n?.t('work_tech') || 'Vai trò & Công nghệ';
        hFeatures.innerText = window.i18n?.t('work_features') || 'Công việc chính';
        hResult.innerText = window.i18n?.t('work_result') || 'Kết quả & Đóng góp';
    } else if (item.category === 'timeline') {
        hTech.innerText = window.i18n?.t('timeline_tech') || 'Giới thiệu & Rèn luyện';
        hFeatures.innerText = window.i18n?.t('timeline_features') || 'Thành tích nổi bật';
        hResult.innerText = window.i18n?.t('timeline_result') || 'Hoạt động & Kết quả';
    } else {
        hTech.innerText = window.i18n?.t('project_tech') || 'Công nghệ';
        hFeatures.innerText = window.i18n?.t('project_features') || 'Tính năng nổi bật';
        hResult.innerText = window.i18n?.t('project_result') || 'Kết quả';
    }

    const kicker = document.getElementById('m-kicker');
    if (kicker) kicker.innerText = window.i18n?.t(`cat_${item.category}`) || '';

    // Xử lý hình ảnh: giữ vị trí ảnh nếu chỉ đổi ngôn ngữ trong lúc modal mở.
    const keepIndex = modalGallery.key === key ? modalGallery.index : 0;
    modalGallery.key = key;
    modalGallery.images = item.images?.length ? item.images : (item.img ? [item.img] : ['./images/placeholder.svg']);
    modalGallery.title = item.title;
    mainImg.alt = item.title;
    mainImg.onerror = function() { this.onerror = null; this.src = './images/placeholder.svg'; };
    galleryDiv.innerHTML = '';
    modalGallery.images.forEach((imgUrl, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgUrl;
        thumb.alt = `${item.title} ${index + 1}`;
        thumb.loading = 'lazy';
        thumb.className = 'gallery-thumb';
        thumb.onclick = () => showModalImage(index);
        thumb.onerror = function() { this.onerror = null; this.src = './images/placeholder.svg'; };
        galleryDiv.appendChild(thumb);
    });
    modalImgWrap.closest('.modal-img-section').classList.toggle('single-image', modalGallery.images.length < 2);
    showModalImage(Math.min(keepIndex, modalGallery.images.length - 1), true);

    // Công nghệ
    const techDiv = document.getElementById('m-tech');
    techDiv.innerHTML = '';
    if (item.tech) {
        item.tech.forEach(t => {
            if (item.category !== 'project') {
                const line = document.createElement('div');
                line.className = 'tech-line';
                const icon = document.createElement('i');
                icon.className = 'fas fa-circle-check';
                const text = document.createElement('span');
                text.textContent = t;
                line.append(icon, text);
                techDiv.appendChild(line);
            } else {
                const tag = document.createElement('span');
                tag.className = 'tech-tag';
                tag.innerText = t;
                techDiv.appendChild(tag);
            }
        });
    }

    // Tính năng
    const featuresUl = document.getElementById('m-features');
    featuresUl.innerHTML = '';
    if (item.features) {
        item.features.forEach(f => {
            const li = document.createElement('li');
            li.innerText = f;
            featuresUl.appendChild(li);
        });
    }

    // Kết quả
    document.getElementById('m-result').innerText = item.result || '';

    // Link Github
    const extra = document.getElementById('m-extra');
    extra.innerHTML = '';
    if (item.category === 'project' && item.link) {
        extra.innerHTML = `<a href="${item.link}" target="_blank" rel="noopener" class="btn btn-primary"><i class="fab fa-github"></i> ${window.i18n?.t('view_github') || 'Xem Code Github'}</a>`;
    }

    if (!modal.classList.contains('open')) {
        modal.querySelector('.modal-content').scrollTop = 0;
        lastFocusedBeforeModal = document.activeElement;
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.querySelector('.close-modal')?.focus({ preventScroll: true }));
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    activeModalKey = null;
    modalGallery.key = null;
    lastFocusedBeforeModal?.focus?.({ preventScroll: true });
}

function showModalImage(index, instant = false) {
    const total = modalGallery.images.length;
    if (!total) return;
    modalGallery.index = (index + total) % total;
    const src = modalGallery.images[modalGallery.index];
    const apply = () => {
        mainImg.src = src;
        mainImg.classList.remove('swapping');
    };
    if (instant) apply();
    else {
        mainImg.classList.add('swapping');
        setTimeout(apply, 160);
    }
    galleryDiv.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
        const active = i === modalGallery.index;
        thumb.classList.toggle('active', active);
        if (active && !instant) thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
    document.getElementById('modalCounter').textContent = `${modalGallery.index + 1} / ${total}`;
}

document.getElementById('modalPrev').addEventListener('click', () => showModalImage(modalGallery.index - 1));
document.getElementById('modalNext').addEventListener('click', () => showModalImage(modalGallery.index + 1));
mainImg.addEventListener('click', openFullscreen);

// Vuốt trái/phải trên ảnh modal (mobile).
let modalTouchX = null;
modalImgWrap.addEventListener('touchstart', (e) => { modalTouchX = e.touches[0].clientX; }, { passive: true });
modalImgWrap.addEventListener('touchend', (e) => {
    if (modalTouchX === null) return;
    const dx = e.changedTouches[0].clientX - modalTouchX;
    if (Math.abs(dx) > 45) showModalImage(modalGallery.index + (dx < 0 ? 1 : -1));
    modalTouchX = null;
});

window.addEventListener('languagechange', () => {
    if (currentViewCount !== null) {
        const locale = window.i18n.language === 'en' ? 'en-US' : 'vi-VN';
        counterElement.innerText = currentViewCount.toLocaleString(locale);
    }
    const extraSection = document.getElementById('extra-projects');
    const toggleButton = document.getElementById('toggleBtn');
    if (toggleButton) {
        const label = extraSection?.classList.contains('open')
            ? window.i18n.t('collapse')
            : window.i18n.t('show_more');
        toggleButton.innerHTML = `${label} <i class="fas fa-chevron-down"></i>`;
    }
    document.querySelectorAll('.card-img-wrap').forEach((imageWrap) => {
        imageWrap.setAttribute('aria-label', window.i18n.t('zoom_project'));
    });
    if (activeModalKey && modal.classList.contains('open')) openModal(activeModalKey);
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// ==========================================
// 8. LIGHTBOX - XEM ẢNH TOÀN MÀN HÌNH
// ==========================================
const fullscreenOverlay = document.getElementById('fullscreenOverlay');
const fullscreenImg = document.getElementById('fullscreenImg');
const lbStage = document.getElementById('lbStage');
const lbThumbs = document.getElementById('lbThumbs');
const lbCounter = document.getElementById('lbCounter');
const lbCaption = document.getElementById('lbCaption');
const lbZoomBtn = document.getElementById('lbZoom');
const lightbox = { images: [], index: 0, title: '', zoomed: false };

function openFullscreen() {
    openLightbox(modalGallery.images, modalGallery.index, modalGallery.title);
}

// Giữ tương thích: mở 1 ảnh đơn lẻ.
function showImageFullscreen(sourceImage) {
    openLightbox([sourceImage.currentSrc || sourceImage.src], 0, sourceImage.alt || '');
}

function openLightbox(images, index = 0, title = '') {
    if (!images?.length) return;
    lightbox.images = images;
    lightbox.title = title;
    lbThumbs.innerHTML = '';
    images.forEach((src, i) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = `${title} ${i + 1}`;
        thumb.loading = 'lazy';
        thumb.onerror = function() { this.onerror = null; this.src = './images/placeholder.svg'; };
        thumb.addEventListener('click', (e) => { e.stopPropagation(); showLightboxImage(i); });
        lbThumbs.appendChild(thumb);
    });
    fullscreenOverlay.classList.toggle('single-image', images.length < 2);
    showLightboxImage(index, true);
    fullscreenOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showLightboxImage(index, instant = false) {
    const total = lightbox.images.length;
    lightbox.index = (index + total) % total;
    setLightboxZoom(false);
    const src = lightbox.images[lightbox.index];
    const apply = () => {
        fullscreenImg.onerror = function() { this.onerror = null; this.src = './images/placeholder.svg'; };
        fullscreenImg.src = src;
        fullscreenImg.alt = `${lightbox.title || window.i18n?.t('fullscreen_alt') || 'Ảnh'} (${lightbox.index + 1}/${total})`;
        fullscreenImg.classList.remove('swapping');
    };
    if (instant) apply();
    else {
        fullscreenImg.classList.add('swapping');
        setTimeout(apply, 150);
    }
    lbCounter.textContent = `${lightbox.index + 1} / ${total}`;
    lbCaption.textContent = lightbox.title;
    lbThumbs.querySelectorAll('img').forEach((thumb, i) => {
        thumb.classList.toggle('active', i === lightbox.index);
        if (i === lightbox.index && !instant) thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
}

function setLightboxZoom(on, event) {
    lightbox.zoomed = on;
    lbStage.classList.toggle('zoomed', on);
    lbZoomBtn.innerHTML = on ? '<i class="fas fa-magnifying-glass-minus"></i>' : '<i class="fas fa-magnifying-glass-plus"></i>';
    if (on) {
        panLightbox(event);
    } else {
        fullscreenImg.style.transform = '';
        fullscreenImg.style.transformOrigin = '';
    }
}

function panLightbox(event) {
    if (!lightbox.zoomed) return;
    const rect = fullscreenImg.getBoundingClientRect();
    const x = event ? ((event.clientX - rect.left) / rect.width) * 100 : 50;
    const y = event ? ((event.clientY - rect.top) / rect.height) * 100 : 50;
    fullscreenImg.style.transformOrigin = `${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`;
    fullscreenImg.style.transform = 'scale(2.2)';
}

function closeFullscreen() {
    fullscreenOverlay.classList.remove('active');
    setLightboxZoom(false);
    if (!modal.classList.contains('open')) document.body.style.overflow = '';
}

fullscreenImg.addEventListener('click', (e) => {
    e.stopPropagation();
    setLightboxZoom(!lightbox.zoomed, e);
});
fullscreenImg.addEventListener('mousemove', (e) => {
    if (!lightbox.zoomed) return;
    // Khi đang zoom, origin bám theo vị trí chuột (tính trên kích thước gốc).
    const box = lbStage.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    fullscreenImg.style.transformOrigin = `${x}% ${y}%`;
});
lbZoomBtn.addEventListener('click', (e) => { e.stopPropagation(); setLightboxZoom(!lightbox.zoomed); });
document.getElementById('lbPrev').addEventListener('click', (e) => { e.stopPropagation(); showLightboxImage(lightbox.index - 1); });
document.getElementById('lbNext').addEventListener('click', (e) => { e.stopPropagation(); showLightboxImage(lightbox.index + 1); });

fullscreenOverlay.addEventListener('click', (e) => {
    if (e.target === fullscreenOverlay || e.target === lbStage) closeFullscreen();
});

let lbTouchX = null;
lbStage.addEventListener('touchstart', (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
lbStage.addEventListener('touchend', (e) => {
    if (lbTouchX === null || lightbox.zoomed) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 45) showLightboxImage(lightbox.index + (dx < 0 ? 1 : -1));
    lbTouchX = null;
});

document.addEventListener('keydown', (e) => {
    if (fullscreenOverlay.classList.contains('active')) {
        if (e.key === 'Escape') closeFullscreen();
        else if (e.key === 'ArrowRight') showLightboxImage(lightbox.index + 1);
        else if (e.key === 'ArrowLeft') showLightboxImage(lightbox.index - 1);
        return;
    }
    if (modal.classList.contains('open')) {
        if (e.key === 'Escape') closeModal();
        else if (e.key === 'ArrowRight') showModalImage(modalGallery.index + 1);
        else if (e.key === 'ArrowLeft') showModalImage(modalGallery.index - 1);
    }
});

// ==========================================
// 9. CONTACT FORM - VALIDATE & SOẠN EMAIL
// ==========================================
const CONTACT_EMAIL = 'hvlongg@gmail.com';
const contactForm = document.getElementById('contactForm');
const MSG_MIN = 10;

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.classList.toggle('error', type === 'error');
    toast.querySelector('i').className = type === 'error' ? 'fas fa-circle-exclamation' : 'fas fa-check-circle';
    toast.querySelector('span').innerText = message;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function validateField(input) {
    const field = input.closest('.field');
    const value = input.value.trim();
    let ok = value.length > 0;
    if (input.type === 'email') ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (input.tagName === 'TEXTAREA') ok = value.length >= MSG_MIN;
    field.classList.toggle('invalid', !ok);
    field.classList.toggle('valid', ok);
    return ok;
}

function collectContactPayload() {
    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const messageInput = document.getElementById('c-msg');
    const results = [nameInput, emailInput, messageInput].map(validateField);
    if (results.includes(false)) {
        showToast(window.i18n?.t('form_fix') || 'Vui lòng kiểm tra lại các trường được đánh dấu', 'error');
        contactForm.querySelector('.field.invalid .form-input')?.focus();
        return null;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const topicInput = contactForm.querySelector('input[name="topic"]:checked');
    const topic = topicInput ? (window.i18n?.t(`topic_${topicInput.value}`) || topicInput.value) : '';

    const subject = `[${topic}] ` + (window.i18n?.t('email_subject', name) || `Liên hệ từ ${name} - Portfolio Hoàng Văn Long`);
    const body = [
        window.i18n?.t('email_greeting') || 'Xin chào Hoàng Văn Long,',
        '',
        message,
        '',
        window.i18n?.t('sender_info') || 'Thông tin người gửi:',
        `- ${window.i18n?.t('sender_name') || 'Họ tên'}: ${name}`,
        `- ${window.i18n?.t('reply_email') || 'Email phản hồi'}: ${email}`,
        `- ${window.i18n?.t('topic_label') || 'Chủ đề'}: ${topic}`,
        '',
        window.i18n?.t('email_footer') || 'Tin nhắn này được soạn từ Portfolio Website.'
    ].join('\n');
    return { subject, body };
}

function sendMessage(event) {
    event?.preventDefault();
    const payload = collectContactPayload();
    if (!payload) return;

    const gmailComposeUrl =
        'https://mail.google.com/mail/?view=cm&fs=1' +
        `&to=${encodeURIComponent(CONTACT_EMAIL)}` +
        `&su=${encodeURIComponent(payload.subject)}` +
        `&body=${encodeURIComponent(payload.body)}`;

    const sendBtn = document.getElementById('sendBtn');
    sendBtn.classList.add('loading');
    sendBtn.disabled = true;
    showToast(window.i18n?.t('composing_email') || 'Đang chuyển tới trang soạn email...');

    // Mở tab mới để người dùng không rời portfolio; fallback sang tab hiện tại nếu bị chặn popup.
    setTimeout(() => {
        const win = window.open(gmailComposeUrl, '_blank', 'noopener');
        if (!win) window.location.assign(gmailComposeUrl);
        sendBtn.classList.remove('loading');
        sendBtn.disabled = false;
    }, 450);
}

document.getElementById('mailtoBtn')?.addEventListener('click', () => {
    const payload = collectContactPayload();
    if (!payload) return;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
});

contactForm?.querySelectorAll('.form-input').forEach((input) => {
    input.addEventListener('blur', () => { if (input.value.trim()) validateField(input); });
    input.addEventListener('input', () => {
        if (input.closest('.field').classList.contains('invalid')) validateField(input);
    });
});

const msgInput = document.getElementById('c-msg');
const charCount = document.getElementById('charCount');
msgInput?.addEventListener('input', () => {
    charCount.textContent = `${msgInput.value.length} / ${msgInput.maxLength}`;
});

// Sao chép email / số điện thoại.
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
    }
}
window.copyText = copyText;

document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
        const ok = await copyText(btn.dataset.copy);
        if (ok) {
            btn.classList.add('copied');
            btn.innerHTML = '<i class="fas fa-check"></i>';
            showToast(window.i18n?.t('copied') || 'Đã sao chép!');
            setTimeout(() => {
                btn.classList.remove('copied');
                btn.innerHTML = '<i class="far fa-copy"></i>';
            }, 1800);
        } else {
            showToast(window.i18n?.t('copy_failed') || 'Không thể sao chép', 'error');
        }
    });
});

// ==========================================
// 10. INTERSECTION OBSERVER & HIỆU ỨNG CUỘN
// ==========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-reveal').forEach(el => observer.observe(el));

const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.contact-card').forEach((card, index) => {
                setTimeout(() => card.classList.add('visible'), index * 70);
            });
            contactObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

const contactGrid = document.getElementById('contactGrid');
if (contactGrid) contactObserver.observe(contactGrid);

// Đếm số trong hero stats.
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count) || 0;
        const start = performance.now();
        const duration = reduceMotion ? 0 : 1400;
        const tick = (now) => {
            const p = duration ? Math.min(1, (now - start) / duration) : 1;
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        statObserver.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll('.stat-num').forEach(el => statObserver.observe(el));

// Thanh tiến trình cuộn, nav thu gọn, nút lên đầu trang, highlight menu.
const mainNav = document.getElementById('mainNav');
const backToTop = document.getElementById('backToTop');
const navSectionLinks = document.querySelectorAll('.nav-links a[data-section]');
let scrollTicking = false;

function onScroll() {
    const y = window.scrollY;
    mainNav.classList.toggle('scrolled', y > 30);
    backToTop.classList.toggle('show', y > 700);

    let current = null;
    ['tab-section', 'featured-activities', 'contact'].forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
    });
    navSectionLinks.forEach(link => link.classList.toggle('active', link.dataset.section === current));
    scrollTicking = false;
}
window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScroll);
    }
}, { passive: true });
onScroll();

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

// ==========================================
// 11. HIỆU ỨNG HOVER CAO CẤP (chỉ thiết bị có chuột)
// ==========================================
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer && !reduceMotion) {
    // Thẻ nghiêng 3D + spotlight theo vị trí chuột.
    document.querySelectorAll('.tilt').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            el.style.setProperty('--mx', `${px * 100}%`);
            el.style.setProperty('--my', `${py * 100}%`);
            el.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * 2}deg) rotateY(${(px - 0.5) * 2.5}deg) translateY(-4px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('.contact-card').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });

}

// ==========================================
// 12. LIÊN KẾT LIÊN HỆ
// ==========================================
// Link ngoài luôn mở tab mới, an toàn.
document.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
});
// Máy tính không gọi/nhắn được qua tel:/sms: → sao chép số thay vì "bấm không phản hồi".
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
document.querySelectorAll('a[href^="tel:"], a[href^="sms:"]').forEach((a) => {
    a.addEventListener('click', async (e) => {
        if (isTouchDevice) return;
        e.preventDefault();
        const number = a.getAttribute('href').replace(/^(tel|sms):/, '');
        const ok = await copyText(number);
        showToast(ok ? (window.i18n?.t('phone_copied') || 'Đã sao chép số điện thoại!') : number, ok ? 'success' : 'error');
    });
});

document.getElementById('footerDragon')?.addEventListener('click', () => window.dragonAssistant?.open());

// ==========================================
// 13. CHẶN TẢI ẢNH (chuột phải, kéo thả, nhấn giữ, Ctrl+S)
// Lưu ý: chỉ ngăn thao tác thông thường — không thể chặn tuyệt đối
// vì trình duyệt luôn phải tải ảnh về để hiển thị.
// ==========================================
const PROTECTED_MEDIA = 'img, .card-img-wrap, .slide-media, .lb-stage, .modal-img-main-wrap, .avatar-container, .gallery-thumb, .lb-thumbs';
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest(PROTECTED_MEDIA)) e.preventDefault();
});
document.addEventListener('dragstart', (e) => {
    if (e.target.closest(PROTECTED_MEDIA)) e.preventDefault();
});
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') e.preventDefault();
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

