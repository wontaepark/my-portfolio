import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Wontae Portfolio',
  description: '개인 포트폴리오 웹사이트 - 기술 역량과 프로젝트 경험을 소개합니다.',
  keywords: ['포트폴리오', '개발자', '프론트엔드', 'React', 'Next.js'],
  authors: [{ name: 'Wontae' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
