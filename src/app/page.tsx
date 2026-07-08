"use client";
import React, { useState } from "react";
import { Search, User, Play, CheckCircle2, MonitorSmartphone, Headphones, FileText, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// -- TRANSLATIONS --
const translations = {
  KO: {
    logo: { top: "하이", bottom: "베트남어" },
    nav: ['홈', '강의소개', '수강신청', '학습방법', '수강후기', '자료실', '이벤트'],
    consultation: "무료 상담 신청",
    hero: {
      badge: "왕초보도 문제없는 🚀",
      title: <>베트남어,<br />처음부터 <span className="text-primary-pink">하이</span>와 함께!</>,
      desc: <>어렵게 느껴지는 베트남어 성조와 발음,<br />귀여운 하이 프렌즈와 함께 쉽고 재미있게 시작해보세요!</>,
      btn1: "나에게 맞는 강의 찾기",
      btn2: "무료 레벨 테스트",
      placeholder: "Hero Visual / Video Mockup Placeholder",
      detail_link: "자세히 보기"
    },
    metrics: [
      { label: "누적 수강생", value: "10,000+", unit: "명" },
      { label: "수강 만족도", value: "98%", unit: "" },
      { label: "베트남어 전문 강사진", value: "10+", unit: "명" },
      { label: "체계적인 커리큘럼", value: "6", unit: "단계" },
    ],
    courses: {
      title: "지금 가장 인기 있는 강의 🔥",
      desc: "하이 베트남어 수강생들이 선택한 베스트 강좌를 만나보세요.",
      btn: "전체 강의 보기",
      items: [
        { title: "왕초보 탈출 입문반 (발음&성조)", desc: "알파벳부터 성조까지 완벽하게! 베트남어의 기초를 탄탄하게 다지는 첫 걸음.", badge: "BEST", badgeType: "best" },
        { title: "핵심 패턴 생활 회화", desc: "현지인들이 매일 쓰는 50가지 핵심 패턴으로 입이 트이는 실전 회화 클래스.", badge: "추천", badgeType: "recommend" },
        { title: "OPI 자격증 단기 완성반", desc: "기업 출강 전문 강사진의 노하우! IL/IM 목표 단기 속성 패키지.", badge: "BEST", badgeType: "best" },
        { title: "비즈니스 실무 베트남어", desc: "이메일 작성부터 회의, 프레젠테이션까지! 성공적인 비즈니스를 위한 필수 코스.", badge: "추천", badgeType: "recommend" }
      ]
    },
    teachers: {
      title: "하이 베트남어 대표 강사진",
      desc: "기초부터 자격증까지, 검증된 전문가와 함께하세요.",
      btn: "강사 소개 보기",
      role: "강사",
      items: [
        { name: "김민지", slogan: "기초의 마술사 🎩", tags: ["왕초보 전문", "발음 교정", "생활회화"] },
        { name: "박준호", slogan: "자격증 단기 합격 제조기 🏆", tags: ["OPI/OPIc", "비즈니스", "심화문법"] },
        { name: "응우옌 띠", slogan: "원어민 1:1 밀착 케어 👩‍🏫", tags: ["프리토킹", "현지문화", "발음마스터"] }
      ]
    },
    video: {
      title: "미리 보는 강의 📺",
      desc: "하이 베트남어의 고퀄리티 강의를 직접 확인해보세요.",
      link: "무료 강의 더보기 >",
      adTitle: "\"알파벳도 몰랐는데, 3달 만에 베트남 출장 갔어요!\"",
      adDesc: "하이 베트남어 리얼 수강 후기 & 하이라이트 영상",
      items: [
        { title: "[왕초보 1강] 베트남어 6성조, 노래로 쉽게 외우기", duration: "15:24" },
        { title: "[생활회화 5강] 식당에서 주문할 때 꼭 쓰는 표현 BEST 5", duration: "12:10" },
        { title: "[OPI 꿀팁] 자기소개 스크립트 만능 패턴 3가지", duration: "08:45" }
      ]
    },
    whyus: {
      title: "왜 하이 베트남어일까요?",
      desc: "온라인 학습의 한계를 넘은 완벽한 학습 시스템",
      items: ["쉽고 재미있는 강의", "1:1 맞춤 학습 관리", "모바일 & PC 완전 지원", "듣기 & 말하기 특화", "다양한 무료 학습 자료"]
    },
    reviews: {
      title: "생생한 수강 후기 💬",
      desc: "먼저 경험한 선배 수강생들의 진짜 이야기를 들어보세요.",
      items: [
        { name: "김*지", role: "입문반 수강생", image: "https://randomuser.me/api/portraits/women/1.jpg", text: "처음 배우는 베트남어인데 선생님이 너무 재미있게 가르쳐 주셔서 시간 가는 줄 몰랐어요! 특히 성조 연습할 때 알려주신 꿀팁이 정말 도움 많이 됐습니다. 강추해요!" },
        { name: "이*훈", role: "비즈니스반 수강생", image: "https://randomuser.me/api/portraits/men/2.jpg", text: "주재원 발령 받고 급하게 시작했는데, 비즈니스 실무반 덕분에 현지 직원들과 기본적인 소통이 가능해졌어요. 모바일로 출퇴근길에 볼 수 있어서 너무 좋습니다." },
        { name: "최*연", role: "OPI 준비반 수강생", image: "https://randomuser.me/api/portraits/women/3.jpg", text: "타사 인강 듣다가 포기했었는데, 하이 베트남어는 커리큘럼이 엄청 체계적이에요. 진도율 관리도 해주고 질문하면 답변도 빨라서 과외 받는 기분입니다." },
        { name: "박*우", role: "회화반 수강생", image: "https://randomuser.me/api/portraits/men/4.jpg", text: "단어 외우는 게 제일 힘들었는데, 하이 베트남어의 연상 암기법 덕분에 어휘량이 확 늘었어요. 이제 식당에서 자신 있게 주문할 수 있습니다!" },
        { name: "정*아", role: "입문반 수강생", image: "https://randomuser.me/api/portraits/women/5.jpg", text: "발음 교정을 1:1로 받을 수 있어서 정말 좋았어요. 원어민 선생님 피드백이 꼼꼼해서 성조에 대한 자신감이 생겼습니다." },
        { name: "강*준", role: "회화반 수강생", image: "https://randomuser.me/api/portraits/men/6.jpg", text: "출퇴근 시간에 짬짬이 모바일로 수강했는데, 강의가 짧고 핵심만 짚어줘서 지루하지 않게 끝까지 완강했습니다." },
        { name: "윤*서", role: "OPI 준비반 수강생", image: "https://randomuser.me/api/portraits/women/7.jpg", text: "OPIc 준비 막막했는데, 기출문제 바탕으로 만능 패턴을 정리해주셔서 첫 시험에 IM2 받았습니다! 감사합니다." },
        { name: "임*진", role: "입문반 수강생", image: "https://randomuser.me/api/portraits/men/8.jpg", text: "교재가 정말 알차고 좋아요. 일상 생활에서 바로 쓸 수 있는 표현 위주라 베트남 여행 가서 정말 유용하게 썼습니다." },
        { name: "조*희", role: "비즈니스반 수강생", image: "https://randomuser.me/api/portraits/women/9.jpg", text: "강사님들의 열정이 모니터 너머로도 느껴집니다. 질문 게시판에 글 남기면 거의 실시간으로 답변 달아주셔서 감동했어요." }
      ]
    },
    cta: {
      title: <>베트남어 마스터의 꿈,<br />지금 바로 무료 상담을 신청하세요!</>,
      desc: "전문 학습 매니저가 나에게 딱 맞는 커리큘럼을 설계해 드립니다.",
      btn: "무료 상담 신청하기",
      mascot: "Mascot"
    },
    footer: {
      desc: "가장 쉬운 베트남어 학습의 시작",
      cs: "고객센터 1588-0000",
      time: <>평일 09:00 - 18:00 (점심시간 12:00 - 13:00)<br />주말 및 공휴일 휴무</>,
      col1Title: "강의소개",
      col1Links: ["전체 강의", "베스트 강의", "강사진 소개"],
      col2Title: "수강안내",
      col2Links: ["수강신청", "결제안내", "환불규정"],
      col3Title: "학습지원",
      col3Links: ["학습자료실", "레벨테스트", "수강후기"],
      col4Title: "마이페이지",
      col4Links: ["내 강의실", "1:1 문의", "정보수정"],
      bottomLinks: ["이용약관", "개인정보처리방침", "사업자정보확인"],
      copyright: "Copyright © 하이 베트남어. All rights reserved."
    }
  },
  VI: {
    logo: { top: "Hi", bottom: "Vietnamese" },
    nav: ['Trang chủ', 'Khóa học', 'Đăng ký', 'Cách học', 'Đánh giá', 'Tài liệu', 'Sự kiện'],
    consultation: "Tư vấn miễn phí",
    hero: {
      badge: "Dễ dàng cho người mới 🚀",
      title: <>Tiếng Việt,<br />Bắt đầu cùng <span className="text-primary-pink">Hi</span>!</>,
      desc: <>Phát âm và thanh điệu tiếng Việt không còn khó,<br />Hãy bắt đầu học thật vui cùng những người bạn Hi!</>,
      btn1: "Tìm khóa học phù hợp",
      btn2: "Kiểm tra trình độ miễn phí",
      placeholder: "Chỗ trống video / hình ảnh",
      detail_link: "Chi tiết"
    },
    metrics: [
      { label: "Học viên tích lũy", value: "10,000+", unit: "người" },
      { label: "Mức độ hài lòng", value: "98%", unit: "" },
      { label: "Giảng viên chuyên môn", value: "10+", unit: "người" },
      { label: "Chương trình bài bản", value: "6", unit: "cấp độ" },
    ],
    courses: {
      title: "Các khóa học phổ biến nhất 🔥",
      desc: "Khám phá các khóa học tốt nhất được học viên lựa chọn.",
      btn: "Xem tất cả khóa học",
      items: [
        { title: "Lớp nhập môn (Phát âm & Thanh điệu)", desc: "Từ bảng chữ cái đến thanh điệu! Bước đầu vững chắc cho nền tảng tiếng Việt.", badge: "BEST", badgeType: "best" },
        { title: "Giao tiếp đời sống cốt lõi", desc: "Lớp giao tiếp thực tế giúp bạn mở lời với 50 mẫu câu thiết yếu.", badge: "KHUYÊN DÙNG", badgeType: "recommend" },
        { title: "Luyện thi chứng chỉ OPI cấp tốc", desc: "Bí quyết từ giảng viên chuyên nghiệp! Gói cấp tốc mục tiêu IL/IM.", badge: "BEST", badgeType: "best" },
        { title: "Tiếng Việt thương mại thực hành", desc: "Từ viết email đến họp hành! Khóa học bắt buộc để kinh doanh thành công.", badge: "KHUYÊN DÙNG", badgeType: "recommend" }
      ]
    },
    teachers: {
      title: "Giảng viên tiêu biểu của Hi",
      desc: "Từ cơ bản đến chứng chỉ, hãy đồng hành cùng các chuyên gia.",
      btn: "Xem giới thiệu giảng viên",
      role: "Giảng viên",
      items: [
        { name: "Kim Min-ji", slogan: "Ảo thuật gia căn bản 🎩", tags: ["Chuyên người mới", "Chỉnh phát âm", "Giao tiếp"] },
        { name: "Park Jun-ho", slogan: "Cỗ máy tạo chứng chỉ 🏆", tags: ["OPI/OPIc", "Thương mại", "Ngữ pháp sâu"] },
        { name: "Nguyen Thi", slogan: "Chăm sóc tận tình 1:1 👩‍🏫", tags: ["Giao tiếp tự do", "Văn hóa bản địa", "Master phát âm"] }
      ]
    },
    video: {
      title: "Học thử miễn phí 📺",
      desc: "Trực tiếp trải nghiệm các bài giảng chất lượng cao.",
      link: "Xem thêm bài giảng miễn phí >",
      adTitle: "\"Chưa biết chữ nào, 3 tháng sau tôi đi công tác Việt Nam!\"",
      adDesc: "Đánh giá thực tế từ học viên Hi Vietnamese & Video nổi bật",
      items: [
        { title: "[Bài 1] Dễ dàng nhớ 6 thanh điệu qua bài hát", duration: "15:24" },
        { title: "[Bài 5] TOP 5 câu giao tiếp khi gọi món ở nhà hàng", duration: "12:10" },
        { title: "[Mẹo OPI] 3 mẫu câu vạn năng để giới thiệu bản thân", duration: "08:45" }
      ]
    },
    whyus: {
      title: "Tại sao chọn Hi Vietnamese?",
      desc: "Hệ thống học tập hoàn hảo vượt qua giới hạn học trực tuyến",
      items: ["Bài giảng thú vị, dễ hiểu", "Quản lý lộ trình 1:1", "Hỗ trợ toàn diện Mobile & PC", "Tập trung Nghe & Nói", "Đa dạng tài liệu học miễn phí"]
    },
    reviews: {
      title: "Đánh giá chân thực 💬",
      desc: "Hãy lắng nghe những câu chuyện thật từ các cựu học viên.",
      items: [
        { name: "Kim * Ji", role: "Học viên lớp nhập môn", image: "https://randomuser.me/api/portraits/women/1.jpg", text: "Lần đầu học tiếng Việt nhưng cô giáo dạy rất thú vị nên không thấy thời gian trôi qua luôn! Đặc biệt mẹo luyện thanh điệu rất hữu ích. Đề xuất mạnh nha!" },
        { name: "Lee * Hoon", role: "Học viên lớp thương mại", image: "https://randomuser.me/api/portraits/men/2.jpg", text: "Tôi bắt đầu học gấp vì được cử đi công tác, nhờ lớp thực hành thương mại mà tôi đã giao tiếp cơ bản được với nhân viên bản địa. Rất tiện vì học được trên đường đi làm." },
        { name: "Choi * Yeon", role: "Học viên lớp OPI", image: "https://randomuser.me/api/portraits/women/3.jpg", text: "Tôi từng bỏ cuộc khi học ở nơi khác, nhưng chương trình ở đây rất bài bản. Quản lý tiến độ sát sao và trả lời câu hỏi nhanh như đang học gia sư vậy." },
        { name: "Park * Woo", role: "Học viên lớp giao tiếp", image: "https://randomuser.me/api/portraits/men/4.jpg", text: "Nhớ từ vựng là điều khó nhất, nhưng nhờ phương pháp ghi nhớ liên tưởng của Hi Vietnamese, vốn từ của tôi đã tăng vọt. Giờ tôi có thể tự tin gọi món ở nhà hàng rồi!" },
        { name: "Jung * Ah", role: "Học viên lớp nhập môn", image: "https://randomuser.me/api/portraits/women/5.jpg", text: "Được chỉnh phát âm 1:1 thực sự rất tuyệt vời. Phản hồi của giáo viên bản ngữ rất tỉ mỉ, giúp tôi tự tin hơn với các thanh điệu." },
        { name: "Kang * Jun", role: "Học viên lớp giao tiếp", image: "https://randomuser.me/api/portraits/men/6.jpg", text: "Tôi tranh thủ học trên điện thoại lúc đi làm, bài giảng ngắn gọn và tập trung vào trọng tâm nên tôi không bị chán và đã học hết khóa." },
        { name: "Yoon * Seo", role: "Học viên lớp OPI", image: "https://randomuser.me/api/portraits/women/7.jpg", text: "Ôn thi OPIc thấy mông lung quá, nhưng nhờ giáo viên tổng hợp các mẫu câu vạn năng dựa trên đề thi thật nên tôi đã đạt IM2 ngay lần thi đầu tiên! Cảm ơn trung tâm." },
        { name: "Lim * Jin", role: "Học viên lớp nhập môn", image: "https://randomuser.me/api/portraits/men/8.jpg", text: "Giáo trình rất đầy đủ và hay. Đa số là các mẫu câu dùng ngay trong thực tế nên tôi đã dùng được rất nhiều khi đi du lịch Việt Nam." },
        { name: "Cho * Hee", role: "Học viên lớp thương mại", image: "https://randomuser.me/api/portraits/women/9.jpg", text: "Tôi có thể cảm nhận được sự nhiệt huyết của các giáo viên qua màn hình. Khi tôi để lại câu hỏi trên diễn đàn, họ trả lời gần như ngay lập tức khiến tôi rất cảm động." }
      ]
    },
    cta: {
      title: <>Giấc mơ làm chủ tiếng Việt,<br />Hãy đăng ký tư vấn miễn phí ngay!</>,
      desc: "Chuyên gia học tập sẽ thiết kế lộ trình hoàn hảo dành riêng cho bạn.",
      btn: "Đăng ký tư vấn miễn phí",
      mascot: "Mascot"
    },
    footer: {
      desc: "Khởi đầu học tiếng Việt dễ dàng nhất",
      cs: "Chăm sóc khách hàng: 1588-0000",
      time: <>Ngày thường 09:00 - 18:00 (Nghỉ trưa 12:00 - 13:00)<br />Nghỉ cuối tuần và ngày lễ</>,
      col1Title: "Giới thiệu",
      col1Links: ["Tất cả khóa học", "Khóa học hot nhất", "Giới thiệu giảng viên"],
      col2Title: "Hướng dẫn",
      col2Links: ["Đăng ký học", "Hướng dẫn thanh toán", "Chính sách hoàn tiền"],
      col3Title: "Hỗ trợ học tập",
      col3Links: ["Tài liệu học", "Kiểm tra trình độ", "Đánh giá học viên"],
      col4Title: "Tài khoản",
      col4Links: ["Lớp học của tôi", "Hỏi đáp 1:1", "Sửa thông tin"],
      bottomLinks: ["Điều khoản sử dụng", "Chính sách bảo mật", "Thông tin doanh nghiệp"],
      copyright: "Copyright © Hi Vietnamese. All rights reserved."
    }
  }
};

// -- COMPONENTS --

const Button = ({ children, variant = "primary", className = "", ...props }: any) => {
  const baseStyle = "rounded-full font-medium transition-transform duration-300 inline-flex items-center justify-center active:scale-95";
  const variants = {
    primary: "bg-primary-pink text-white hover:bg-pink-600 shadow-md hover:shadow-pink hover:-translate-y-0.5",
    secondary: "bg-light-blue text-primary-blue hover:bg-blue-100 hover:-translate-y-0.5",
    outline: "bg-white border border-primary-pink text-primary-pink hover:bg-pink-50 hover:-translate-y-0.5",
    white: "bg-white text-primary-pink hover:bg-gray-50 shadow-md hover:shadow-pink hover:-translate-y-0.5",
  };
  return (
    <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Badge = ({ children, type = "best", className = "" }: any) => {
  const styles = {
    best: "bg-primary-pink text-white",
    new: "bg-primary-blue text-white",
    recommend: "bg-accent-yellow text-text-navy",
    free: "bg-light-pink text-primary-pink",
  };
  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-lg ${styles[type as keyof typeof styles]} ${className}`}>
      {children}
    </span>
  );
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 20 } }
};

const CourseCard = ({ title, desc, badge, badgeType, detailText }: any) => (
  <motion.div variants={fadeUp} className="bg-white border border-gray-100 rounded-[28px] overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-500 group cursor-pointer flex flex-col h-full">
    <div className="aspect-video bg-gray-100 relative w-full overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center text-text-light group-hover:scale-105 transition-transform duration-700">
        Image 16:9
      </div>
      <div className="absolute top-4 left-4">
        <Badge type={badgeType}>{badge}</Badge>
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-text-navy tracking-tight mb-2 group-hover:text-primary-blue transition-colors text-balance">{title}</h3>
      <p className="text-text-gray text-sm mb-6 leading-relaxed flex-1">{desc}</p>
      <div className="mt-auto text-primary-blue font-medium flex items-center text-sm">
        {detailText} <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </motion.div>
);

const TeacherCard = ({ name, slogan, tags, btnText, roleText }: any) => (
  <motion.div variants={fadeUp} className="bg-gradient-to-br from-light-pink to-light-blue rounded-[28px] p-6 pt-16 relative mt-16 text-center hover:-translate-y-2 transition-transform duration-500 hover:shadow-hover flex flex-col h-full">
    <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-32 h-32 bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl rounded-full flex items-center justify-center text-text-light overflow-hidden">
      Avatar
    </div>
    <p className="text-primary-pink text-sm font-bold mb-1 tracking-tight">{slogan}</p>
    <h3 className="text-2xl font-extrabold tracking-tight text-text-navy mb-4">{name} {roleText}</h3>
    <div className="flex flex-wrap justify-center gap-2 mb-6">
      {tags.map((tag: string) => (
        <span key={tag} className="bg-white/60 text-text-navy text-xs px-3 py-1 rounded-full font-medium shadow-sm">
          {tag}
        </span>
      ))}
    </div>
    <div className="mt-auto">
      <Button variant="outline" className="w-full py-2.5 text-sm bg-white/80 backdrop-blur-sm">
        {btnText}
      </Button>
    </div>
  </motion.div>
);

const VideoCard = ({ title, duration }: any) => (
  <motion.div variants={fadeUp} className="group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
    <div className="aspect-video bg-gray-100 rounded-2xl relative flex items-center justify-center overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow">
      <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 bg-gray-200"></div>
      <div className="w-12 h-12 bg-white/40 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center z-10 group-hover:bg-primary-pink transition-colors duration-300">
        <Play className="w-5 h-5 text-white fill-white ml-1" />
      </div>
    </div>
    <h4 className="text-lg font-bold text-text-navy tracking-tight group-hover:text-primary-blue transition-colors line-clamp-1">{title}</h4>
    <p className="text-text-gray text-sm mt-1">{duration}</p>
  </motion.div>
);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: { text: string; image: string; name: string; role: string }[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-8 rounded-3xl border border-gray-100 shadow-sm bg-white max-w-xs w-full" key={i}>
                  <p className="text-text-navy leading-relaxed text-sm">{text}</p>
                  <div className="flex items-center gap-3 mt-6">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover bg-gray-100"
                    />
                    <div className="flex flex-col">
                      <div className="font-bold text-text-navy text-sm">{name}</div>
                      <div className="text-text-gray text-xs">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

// -- MAIN PAGE --

export default function Home() {
  const [lang, setLang] = useState<"KO" | "VI">("KO");
  const t = translations[lang];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <main className="min-h-[100dvh] bg-background-default text-text-navy font-sans scroll-smooth">
      
      {/* 1. Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring" }} className="flex items-center cursor-pointer">
            <img src="/logo.jpg" alt="Logo" className="h-12 object-contain" />
          </motion.div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {t.nav.map((item, index) => (
              <Link key={index} href="#" className="hover:text-primary-pink transition-colors">
                {item}
              </Link>
            ))}
          </nav>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring" }} className="flex items-center gap-4">
            <button 
              onClick={() => setLang(prev => prev === "KO" ? "VI" : "KO")} 
              className="hover:scale-110 transition-transform active:scale-95 flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-2xl bg-white shadow-sm" 
              title="Ngôn ngữ / Language"
            >
              {lang === "KO" ? "🇰🇷" : "🇻🇳"}
            </button>
            <button className="text-text-navy hover:text-primary-pink transition-colors"><Search className="w-5 h-5" /></button>
            <button className="text-text-navy hover:text-primary-pink transition-colors"><User className="w-5 h-5" /></button>
            <Button className="px-6 py-2.5 text-sm ml-2 hidden sm:block">{t.consultation}</Button>
          </motion.div>
        </div>
      </header>

      {/* 2. Hero — Minimalist "less is more" */}
      <section className="bg-white min-h-[90vh] relative overflow-hidden flex items-center">
        {/* Subtle background accents */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-light-pink/30 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-light-blue/30 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Floating particles */}
        <motion.div
          className="absolute top-[15%] left-[10%] w-3 h-3 rounded-full bg-primary-pink/20"
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-[60%] right-[15%] w-2 h-2 rounded-full bg-primary-blue/20"
          animate={{ y: [0, 15, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-[25%] left-[25%] w-4 h-4 rounded-full bg-primary-pink/10"
          animate={{ y: [0, -25, 0], x: [0, 10, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute top-[30%] right-[30%] w-2.5 h-2.5 rounded-full bg-primary-blue/15"
          animate={{ y: [0, 20, 0], x: [0, -8, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        <div className="max-w-7xl mx-auto px-8 w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8 md:gap-4">
            
            {/* Left — Description text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
              className="order-2 md:order-1 text-center md:text-left"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="inline-block mb-4"
              >
                <Badge type="free" className="bg-white border border-light-pink px-4 py-1.5 text-sm shadow-sm">
                  {t.hero.badge}
                </Badge>
              </motion.div>
              <p className="text-text-gray text-sm md:text-base leading-relaxed max-w-xs mx-auto md:mx-0 mb-6">
                {t.hero.desc}
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Button className="px-6 py-3 text-sm shadow-pink">{t.hero.btn1}</Button>
                <Button variant="outline" className="px-6 py-3 text-sm">{t.hero.btn2}</Button>
              </div>
            </motion.div>

            {/* Center — Person Image Circle Placeholder */}
            <div className="relative order-1 md:order-2 flex justify-center items-center py-8 md:py-0" style={{ minHeight: '400px' }}>
              {/* Gradient circle behind person */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="absolute z-0 w-[280px] h-[280px] md:w-[350px] md:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #EC4F9B 0%, #6D94D4 100%)',
                }}
              />
              {/* Secondary ring */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.15 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                className="absolute z-0 w-[320px] h-[320px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full border-2 border-primary-pink/30"
              />
              {/* Pulsing glow */}
              <motion.div
                className="absolute z-0 w-[280px] h-[280px] md:w-[350px] md:h-[350px] lg:w-[420px] lg:h-[420px] rounded-full"
                style={{
                  background: 'linear-gradient(135deg, #EC4F9B 0%, #6D94D4 100%)',
                  filter: 'blur(40px)',
                }}
                animate={{ opacity: [0.15, 0.25, 0.15] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Person image placeholder — replace src with real person later */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="relative z-10 w-[320px] h-[480px] md:w-[400px] md:h-[560px] lg:w-[460px] lg:h-[640px] flex items-end justify-center"
              >
                {/* Drop file: public/hero-person.png */}
                <img
                  src="/hero-person.png"
                  alt="Hero person"
                  className="w-full h-auto scale-[1.6] object-cover object-top -translate-y-[30%]"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<div class="w-full h-full flex flex-col items-center justify-center text-text-light text-center px-4"><span class="text-5xl mb-3">🧑</span><span class="text-sm font-medium">Add hero-person.png to public/</span></div>';
                  }}
                />
              </motion.div>
            </div>

            {/* Right — Massive stacked typography */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="z-20 order-3 flex items-center justify-center md:justify-start"
            >
              <h1 className="text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9] tracking-tighter">
                <motion.span
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="block text-primary-blue"
                >
                  {lang === "KO" ? "베트남어" : "Tiếng"}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="block text-text-navy/10 text-5xl sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold"
                >
                  {lang === "KO" ? "처음부터" : "Việt"}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="block text-primary-pink"
                >
                  {lang === "KO" ? "하이." : "Hi."}
                </motion.span>
              </h1>
            </motion.div>

          </div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-text-navy/20 flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary-pink"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. Trust Metrics Bar */}
      <section className="relative z-20 -mt-12 px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", delay: 0.2 }} className="max-w-6xl mx-auto bg-white rounded-[28px] shadow-hover border border-gray-50 py-8 px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-100 text-center">
          {t.metrics.map((metric, idx) => (
            <div key={idx} className="py-2">
              <div className="text-text-gray text-sm mb-1 font-medium">{metric.label}</div>
              <div className={`text-3xl lg:text-4xl font-extrabold tracking-tight ${idx % 2 === 0 ? 'text-primary-blue' : 'text-primary-pink'}`}>
                {metric.value}
                <span className="text-xl text-text-navy font-bold">{metric.unit}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* 4. Popular Courses */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-text-navy mb-4 text-balance">{t.courses.title}</motion.h2>
          <motion.p variants={fadeUp} className="text-text-gray text-lg text-balance">{t.courses.desc}</motion.p>
        </motion.div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.courses.items.map((course, idx) => (
             <CourseCard key={idx} title={course.title} desc={course.desc} badge={course.badge} badgeType={course.badgeType} detailText={t.hero.detail_link} />
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-12 text-center">
          <Button variant="outline" className="px-8 py-3 bg-white">{t.courses.btn}</Button>
        </motion.div>
      </section>

      {/* 5. Teacher Section */}
      <section className="bg-background-subtle py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-12">
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-text-navy mb-4 text-balance">{t.teachers.title}</motion.h2>
            <motion.p variants={fadeUp} className="text-text-gray text-lg text-balance">{t.teachers.desc}</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-3 gap-8 mt-16 items-stretch">
            {t.teachers.items.map((teacher, idx) => (
              <TeacherCard key={idx} name={teacher.name} slogan={teacher.slogan} tags={teacher.tags} btnText={t.teachers.btn} roleText={t.teachers.role} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Sample Video Section */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-end mb-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-text-navy mb-4 text-balance">{t.video.title}</motion.h2>
            <motion.p variants={fadeUp} className="text-text-gray text-lg text-balance">{t.video.desc}</motion.p>
          </motion.div>
          <Link href="#" className="text-primary-blue font-medium hover:underline hidden sm:block">{t.video.link}</Link>
        </div>
        
        {/* Main Ad Video */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring" }} className="w-full aspect-video md:aspect-[21/9] bg-text-navy rounded-[32px] overflow-hidden relative group cursor-pointer mb-8 shadow-2xl hover:shadow-pink transition-shadow duration-500">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <div className="w-20 h-20 bg-primary-pink/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(236,79,155,0.4)] group-hover:scale-110 transition-transform duration-500 border border-white/20">
              <Play className="w-8 h-8 text-white fill-white ml-2" />
            </div>
            <h3 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight mt-6 text-center max-w-2xl text-balance">
              {t.video.adTitle}
            </h3>
            <p className="text-white/80 mt-2 text-center text-balance">{t.video.adDesc}</p>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {t.video.items.map((video, idx) => (
            <VideoCard key={idx} title={video.title} duration={video.duration} />
          ))}
        </motion.div>
      </section>

      {/* 7. Why Us (Asymmetric / Staggered Layout) */}
      <section className="bg-text-navy text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise pointer-events-none opacity-10"></div>
        <div className="absolute -left-[20%] top-[10%] w-[50%] h-[50%] bg-primary-pink/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-24">
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight mb-4 text-balance">{t.whyus.title}</motion.h2>
            <motion.p variants={fadeUp} className="text-white/70 text-lg text-balance">{t.whyus.desc}</motion.p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-12 md:gap-x-16 md:gap-y-24">
            {[
              { icon: CheckCircle2, text: t.whyus.items[0], offset: "0" },
              { icon: User, text: t.whyus.items[1], offset: "md:translate-y-12" },
              { icon: MonitorSmartphone, text: t.whyus.items[2], offset: "0" },
              { icon: Headphones, text: t.whyus.items[3], offset: "md:translate-y-12" },
              { icon: FileText, text: t.whyus.items[4], offset: "0" }
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", delay: idx * 0.1 }}
                className={`flex flex-col items-center text-center group w-[40%] md:w-[25%] ${item.offset}`}
              >
                <div className="w-24 h-24 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-primary-pink/20 transition-colors duration-500 shadow-xl group-hover:scale-105">
                  <item.icon className="w-10 h-10 text-primary-pink" />
                </div>
                <h4 className="font-bold text-lg tracking-tight text-balance">{item.text}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Reviews (Scrolling Columns) */}
      <section className="bg-background-subtle py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center mb-16 px-8">
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold tracking-tight text-text-navy mb-4 text-balance">{t.reviews.title}</motion.h2>
            <motion.p variants={fadeUp} className="text-text-gray text-lg text-balance">{t.reviews.desc}</motion.p>
          </motion.div>
          
          <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] h-[600px] overflow-hidden px-8">
            <TestimonialsColumn testimonials={t.reviews.items.slice(0, 3)} duration={15} />
            <TestimonialsColumn testimonials={t.reviews.items.slice(3, 6)} className="hidden md:block" duration={19} />
            <TestimonialsColumn testimonials={t.reviews.items.slice(6, 9)} className="hidden lg:block" duration={17} />
          </div>
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section className="py-24 px-8 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", bounce: 0.4, duration: 0.8 }} className="bg-gradient-to-r from-primary-pink to-primary-blue rounded-[32px] p-12 lg:p-20 text-center relative overflow-hidden shadow-pink">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight text-balance">
              {t.cta.title}
            </h2>
            <p className="text-white/90 text-lg mb-10 text-balance">
              {t.cta.desc}
            </p>
            <Button variant="white" className="px-10 py-4 text-lg shadow-xl hover:-translate-y-1">
              {t.cta.btn}
            </Button>
          </div>

          <div className="absolute -bottom-4 right-10 w-32 h-32 opacity-50 hidden md:block">
            <div className="w-full h-full bg-white/30 rounded-t-full flex items-center justify-center font-bold text-white tracking-tight">{t.cta.mascot}</div>
          </div>
        </motion.div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div>
              <div className="flex items-center cursor-pointer mb-4">
                <img src="/logo.jpg" alt="Logo" className="h-10 object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
              </div>
              <p className="text-text-gray text-sm">{t.footer.desc}</p>
              
              <div className="mt-8">
                <h4 className="text-text-navy font-bold text-lg mb-2 tracking-tight">{t.footer.cs}</h4>
                <p className="text-text-light text-sm">{t.footer.time}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-16">
              <div>
                <h5 className="font-bold text-text-navy mb-4 tracking-tight">{t.footer.col1Title}</h5>
                <ul className="text-text-gray text-sm space-y-3">
                  {t.footer.col1Links.map((link, idx) => (
                    <li key={idx}><Link href="#" className="hover:text-primary-pink transition-colors">{link}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-text-navy mb-4 tracking-tight">{t.footer.col2Title}</h5>
                <ul className="text-text-gray text-sm space-y-3">
                  {t.footer.col2Links.map((link, idx) => (
                     <li key={idx}><Link href="#" className="hover:text-primary-pink transition-colors">{link}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-text-navy mb-4 tracking-tight">{t.footer.col3Title}</h5>
                <ul className="text-text-gray text-sm space-y-3">
                  {t.footer.col3Links.map((link, idx) => (
                    <li key={idx}><Link href="#" className="hover:text-primary-pink transition-colors">{link}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-text-navy mb-4 tracking-tight">{t.footer.col4Title}</h5>
                <ul className="text-text-gray text-sm space-y-3">
                  {t.footer.col4Links.map((link, idx) => (
                     <li key={idx}><Link href="#" className="hover:text-primary-pink transition-colors">{link}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-light">
            <div className="flex gap-4">
              <Link href="#" className="hover:text-text-gray transition-colors">{t.footer.bottomLinks[0]}</Link>
              <Link href="#" className="font-bold hover:text-text-gray transition-colors">{t.footer.bottomLinks[1]}</Link>
              <Link href="#" className="hover:text-text-gray transition-colors">{t.footer.bottomLinks[2]}</Link>
            </div>
            <div className="text-center">
              {t.footer.copyright}
            </div>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 text-text-navy font-bold transition-colors">IN</div>
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 text-text-navy font-bold transition-colors">YT</div>
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 text-text-navy font-bold transition-colors">KA</div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
