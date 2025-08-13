import ProjectCard from './ProjectCard';

const projects = [
  {
    title: '포트폴리오 웹사이트',
    description: 'Next.js와 Tailwind CSS를 활용한 반응형 개인 포트폴리오 웹사이트입니다. 다크모드 지원과 SEO 최적화가 포함되어 있습니다.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/yourusername/portfolio',
    liveUrl: 'https://your-portfolio.vercel.app'
  },
  {
    title: '할일 관리 앱',
    description: 'React와 로컬 스토리지를 활용한 간단한 할일 관리 애플리케이션입니다. 할일 추가, 완료, 삭제 기능을 제공합니다.',
    technologies: ['React', 'JavaScript', 'CSS3', 'LocalStorage'],
    githubUrl: 'https://github.com/yourusername/todo-app',
    liveUrl: 'https://your-todo-app.vercel.app'
  },
  {
    title: '날씨 정보 앱',
    description: 'OpenWeatherMap API를 활용한 날씨 정보 애플리케이션입니다. 현재 날씨와 5일 예보를 확인할 수 있습니다.',
    technologies: ['React', 'API', 'Axios', 'CSS3'],
    githubUrl: 'https://github.com/yourusername/weather-app',
    liveUrl: 'https://your-weather-app.vercel.app'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              프로젝트
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              최근에 작업한 주요 프로젝트들입니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

