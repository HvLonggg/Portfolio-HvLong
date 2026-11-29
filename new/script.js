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

        imageWrap.addEventListener('click', () => {
            showImageFullscreen(projectImage);
        });

        imageWrap.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showImageFullscreen(projectImage);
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
function switchTab(tabId) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    const btns = document.querySelectorAll('.tab-btn');
    if (tabId === 'projects') btns[0].classList.add('active');
    if (tabId === 'skills') btns[1].classList.add('active');
    if (tabId === 'journey') btns[2].classList.add('active');
}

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

let scrollPos = 0;
let baseSpeed = 0.8;
const maxSpeed = 15.0;
let targetVelocity = -baseSpeed;
let currentVelocity = -baseSpeed;

function animateSlider() {
    currentVelocity += (targetVelocity - currentVelocity) * 0.05;
    scrollPos += currentVelocity;

    const itemWidth = 380;
    const totalWidth = itemWidth * originalItems.length;

    if (scrollPos <= -totalWidth) {
        scrollPos += totalWidth;
    } else if (scrollPos > 0) {
        scrollPos -= totalWidth;
    }

    track.style.transform = `translateX(${scrollPos}px)`;

    if (Math.abs(targetVelocity) > baseSpeed) {
        if (targetVelocity > 0) {
            targetVelocity -= 0.2;
            if (targetVelocity < -baseSpeed) targetVelocity = -baseSpeed;
        } else {
            targetVelocity += 0.2;
            if (targetVelocity > -baseSpeed) targetVelocity = -baseSpeed;
        }
    } else {
        targetVelocity = -baseSpeed;
    }
    
    requestAnimationFrame(animateSlider);
}

function boostSpeed(direction) {
    targetVelocity = direction * maxSpeed;
}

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

    // Xử lý hình ảnh
    mainImg.onerror = function() { this.onerror = null; this.src = 'https://via.placeholder.com/700x500?text=No+Image'; };
    if (item.images && item.images.length > 0) {
        mainImg.src = item.images[0];
        galleryDiv.innerHTML = '';
        item.images.forEach((imgUrl, index) => {
            const thumb = document.createElement('img');
            thumb.src = imgUrl;
            thumb.className = 'gallery-thumb';
            if (index === 0) thumb.classList.add('active');
            thumb.onclick = function() {
                mainImg.src = imgUrl;
                document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            };
            thumb.onerror = function() { this.onerror = null; this.src = 'https://via.placeholder.com/100?text=IMG'; };
            galleryDiv.appendChild(thumb);
        });
    } else {
        mainImg.src = item.img || '';
        galleryDiv.innerHTML = '';
    }

    // Công nghệ
    const techDiv = document.getElementById('m-tech');
    techDiv.innerHTML = '';
    if (item.tech) {
        item.tech.forEach(t => {
            const tag = document.createElement('span');
            if (item.category !== 'project') {
                tag.style.display = 'block';
                tag.style.marginBottom = '5px';
                tag.style.fontSize = '0.95rem';
                tag.style.color = '#ccc';
                tag.innerHTML = `<i class="fas fa-check" style="color:#8b5cf6; margin-right:8px;"></i> ${t}`;
            } else {
                tag.className = 'tech-tag';
                tag.innerText = t;
            }
            techDiv.appendChild(tag);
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
        extra.innerHTML = `<a href="${item.link}" target="_blank" class="btn btn-primary" style="width:100%; justify-content:center;"><i class="fab fa-github"></i> ${window.i18n?.t('view_github') || 'Xem Code Github'}</a>`;
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
    activeModalKey = null;
}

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
// 8. FULLSCREEN IMAGE
// ==========================================
const fullscreenOverlay = document.getElementById('fullscreenOverlay');
const fullscreenImg = document.getElementById('fullscreenImg');

function openFullscreen() {
    showImageFullscreen(mainImg);
}

function showImageFullscreen(sourceImage) {
    fullscreenImg.src = sourceImage.currentSrc || sourceImage.src;
    fullscreenImg.alt = sourceImage.alt || window.i18n?.t('fullscreen_alt') || 'Ảnh dự án phóng to';
    fullscreenOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFullscreen() {
    fullscreenOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Đóng fullscreen khi click vào overlay
fullscreenOverlay.addEventListener('click', (e) => {
    if (e.target === fullscreenOverlay || e.target === fullscreenImg) {
        closeFullscreen();
    }
});

// Đóng fullscreen khi nhấn ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fullscreenOverlay.classList.contains('active')) {
        closeFullscreen();
    }
});

// ==========================================
// 9. CONTACT FORM - GỬI EMAIL TRỰC TIẾP
// ==========================================
function sendMessage(event) {
    event?.preventDefault();

    const nameInput = document.getElementById('c-name');
    const emailInput = document.getElementById('c-email');
    const messageInput = document.getElementById('c-msg');
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        alert(window.i18n?.t('fill_all') || 'Vui lòng điền đầy đủ thông tin!');
        return;
    }

    if (!emailInput.checkValidity()) {
        alert(window.i18n?.t('invalid_email') || 'Vui lòng nhập địa chỉ email hợp lệ!');
        emailInput.focus();
        return;
    }

    const recipient = 'hvlongg@gmail.com';
    const subject = window.i18n?.t('email_subject', name) || `Liên hệ từ ${name} - Portfolio Hoàng Văn Long`;
    const body = [
        window.i18n?.t('email_greeting') || 'Xin chào Hoàng Văn Long,',
        '',
        message,
        '',
        window.i18n?.t('sender_info') || 'Thông tin người gửi:',
        `- ${window.i18n?.t('sender_name') || 'Họ tên'}: ${name}`,
        `- ${window.i18n?.t('reply_email') || 'Email phản hồi'}: ${email}`,
        '',
        window.i18n?.t('email_footer') || 'Tin nhắn này được soạn từ Portfolio Website.'
    ].join('\n');

    const gmailComposeUrl =
        'https://mail.google.com/mail/?view=cm&fs=1' +
        `&to=${encodeURIComponent(recipient)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    const toast = document.getElementById('toast');
    toast.querySelector('span').innerText = window.i18n?.t('composing_email') || 'Đang chuyển tới trang soạn email...';
    toast.classList.add('show');

    setTimeout(() => window.location.assign(gmailComposeUrl), 350);
}

// ==========================================
// 10. INTERSECTION OBSERVER
// ==========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-reveal').forEach(el => observer.observe(el));

// Contact cards animation
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.contact-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            });
            contactObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

const contactGrid = document.getElementById('contactGrid');
if (contactGrid) {
    contactObserver.observe(contactGrid);
}
