# 🧾 Product Requirements Document (PRD)

## 📌 프로젝트 개요

**프로젝트명**: Wontae 포트폴리오 웹사이트  
**목적**: 개인 포트폴리오를 통해 기술 역량, 프로젝트 경험, 연락처 정보를 효과적으로 전달  
**타겟 사용자**: 채용 담당자, 협업 제안자, 기술 커뮤니티

---

## 🎯 주요 목표

- 깔끔하고 반응형 디자인
- 빠른 로딩 속도와 SEO 최적화
- Tailwind CSS 기반 스타일링
- Cursor를 활용한 AI 기반 개발 효율화
- Vercel을 통한 배포 및 도메인 연결

---

## 🧩 핵심 기능

### 1. 소개 섹션
- 이름, 직업, 간단한 인사말
- 프로필 이미지 (선택)

### 2. 기술 스택
- 사용하는 언어 및 툴 아이콘 나열
- Tailwind로 정렬된 리스트 또는 아이콘 카드

### 3. 프로젝트 섹션
- 2~3개 주요 프로젝트 카드
- 프로젝트명, 설명, 기술 스택, 링크

### 4. 연락처 섹션
- 이메일 주소
- GitHub, LinkedIn 링크
- 간단한 연락 폼 (선택)

---

## 🖼️ 디자인 요구사항

- Tailwind CSS 기반
- 다크모드 지원 (선택)
- 반응형 레이아웃 (모바일/태블릿/PC)
- 폰트: 기본 Sans-serif 또는 Google Fonts 사용

---

## ⚙️ 기술 스택

| 항목 | 선택 기술 |
|------|-----------|
| 프레임워크 | Next.js (TypeScript) |
| 스타일링 | Tailwind CSS |
| 개발환경 | Cursor |
| 배포 | Vercel |
| 버전관리 | GitHub |
| AI 보조 | GPT-4 (Cursor 내 Ask 기능) |

---

## 📂 폴더 구조 예시

```plaintext
my-portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   ├── components/
│   │   ├── Profile.tsx
│   │   ├── ProjectCard.tsx
│   ├── styles/
│   │   └── globals.css
├── public/
│   └── profile.jpg
├── tailwind.config.js
├── package.json
└── README.md
