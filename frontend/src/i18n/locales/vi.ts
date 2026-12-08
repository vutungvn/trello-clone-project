import type { Messages } from "./en";

export const vi = {
  screens: {
    register: "Đăng ký tài khoản",
    login: "Đăng nhập",
    boards: "Board của tôi",
    board: "Bảng Kanban",
    card: "Chi tiết card",
    profile: "Hồ sơ cá nhân",
    profileSecurity: "Đổi mật khẩu và bảo mật",
    notFound: "Không tìm thấy board",
  },
  common: {
    underConstruction: "Màn hình đang được dựng.",
    screenNav: "Các màn hình",
  },
  language: {
    label: "Ngôn ngữ",
    triggerLabel: "Ngôn ngữ: {{name}}",
  },
  comingSoon: "Sắp ra mắt",
  time: {
    justNow: "Vừa xong",
    minutesAgo: "{{count}}p trước",
    hoursAgo: "{{count}} giờ trước",
    yesterday: "Hôm qua",
    daysAgo: "{{count}} ngày trước",
    today: "Hôm nay",
    at: "lúc",
  },
  dueStatus: {
    overdue: "Quá hạn",
    dueSoon: "Sắp đến hạn",
    complete: "Hoàn thành",
  },
} satisfies Messages;
