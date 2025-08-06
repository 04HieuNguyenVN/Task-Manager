# Task Manager - Ứng dụng Quản lý Công việc

## Giới thiệu

Task Manager là một ứng dụng web hiện đại được xây dựng với React TypeScript, giúp bạn quản lý công việc một cách hiệu quả với giao diện trực quan và dễ sử dụng.

## Công nghệ sử dụng

- **React 18** với **TypeScript**
- **Ant Design** - UI Component Library
- **Ant Charts** - Data Visualization
- **Redux Toolkit** - State Management
- **React DnD** - Drag and Drop functionality
- **Day.js** - Date handling
- **Vite** - Build tool

## Tính năng chính

### ✅ Quản lý công việc

- **CRUD operations**: Thêm, sửa, xóa công việc
- **Trạng thái**: To Do, Doing, Done
- **Độ ưu tiên**: Low, Medium, High, Critical
- **Tags**: Phân loại công việc theo chủ đề
- **Deadline**: Thiết lập hạn chót cho công việc
- **Mô tả**: Thêm chi tiết cho từng công việc

### 🎯 Giao diện Drag & Drop

- Kéo thả công việc giữa các cột trạng thái
- Giao diện trực quan với màu sắc phân biệt
- Hiệu ứng hover và animation mượt mà

### 📊 Thống kê và báo cáo

- Thống kê tổng quan về công việc
- Biểu đồ cột và tròn theo độ ưu tiên/trạng thái
- Tỷ lệ hoàn thành công việc
- Theo dõi công việc quá hạn

### 🔍 Bộ lọc nâng cao

- Lọc theo trạng thái
- Lọc theo độ ưu tiên
- Lọc theo tags
- Lọc theo khoảng thời gian

## Cài đặt và chạy dự án

### Yêu cầu hệ thống

- Node.js >= 18.0.0
- npm hoặc yarn

### Cài đặt

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build

# Preview production build
npm run preview
```

## Cấu trúc dự án

```
src/
├── components/          # UI Components
│   ├── TaskCard.tsx    # Component hiển thị task
│   ├── TaskColumn.tsx  # Cột chứa tasks (drag & drop)
│   ├── TaskModal.tsx   # Modal thêm/sửa task
│   ├── TaskFilters.tsx # Bộ lọc tasks
│   └── Statistics.tsx  # Component thống kê
├── pages/              # Pages
│   ├── TaskBoard.tsx   # Trang quản lý tasks
│   └── Dashboard.tsx   # Trang thống kê
├── store/              # Redux Store
│   ├── index.ts        # Store configuration
│   └── taskSlice.ts    # Task slice với reducers
├── types/              # TypeScript types
│   └── task.ts         # Task-related types
├── utils/              # Utilities
│   └── constants.ts    # Constants và helpers
└── App.tsx             # Main App component
```

## Sử dụng

### 1. Thêm công việc mới

- Click vào nút "Thêm công việc mới" trong sidebar
- Điền thông tin: tiêu đề, mô tả, trạng thái, độ ưu tiên, tags, deadline
- Click "Thêm" để lưu

### 2. Quản lý công việc

- **Sửa**: Click icon chỉnh sửa trên task card
- **Xóa**: Click icon xóa trên task card (có xác nhận)
- **Di chuyển**: Kéo thả task card giữa các cột

### 3. Lọc công việc

- Sử dụng sidebar để lọc theo các tiêu chí
- Click "Xóa bộ lọc" để hiển thị tất cả

### 4. Xem thống kê

- Click tab "Thống kê" để xem báo cáo tổng quan
- Chuyển đổi giữa biểu đồ theo độ ưu tiên và trạng thái

## Features Demo

- **Drag & Drop**: Kéo task từ "To Do" sang "Doing" hoặc "Done"
- **Real-time Updates**: Thống kê cập nhật ngay lập tức khi có thay đổi
- **Responsive Design**: Giao diện tối ưu cho desktop và mobile
- **Vietnamese Localization**: Giao diện tiếng Việt hoàn chỉnh

## Phát triển

### Available Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build
- `npm run lint` - Chạy ESLint

### Code Standards

- TypeScript strict mode
- ESLint + Prettier
- Ant Design component patterns
- Redux Toolkit best practices

## Đóng góp

Mọi đóng góp đều được hoan nghênh! Vui lòng:

1. Fork dự án
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## License

Distributed under the MIT License.

## Liên hệ

Dự án được phát triển với mục đích học tập và demo các công nghệ hiện đại trong React ecosystem.
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
