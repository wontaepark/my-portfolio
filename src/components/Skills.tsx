import SkillCard from './SkillCard';

const skills = [
  { name: 'React', icon: '⚛️', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', category: 'Frontend' },
  { name: 'TypeScript', icon: '📘', category: 'Language' },
  { name: 'JavaScript', icon: '💛', category: 'Language' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Styling' },
  { name: 'HTML/CSS', icon: '🌐', category: 'Frontend' },
  { name: 'Node.js', icon: '🟢', category: 'Backend' },
  { name: 'Git', icon: '📝', category: 'Tools' },
  { name: 'Vercel', icon: '🚀', category: 'Deployment' },
];

export default function Skills() {
  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              기술 스택
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              프로젝트에서 사용하는 주요 기술들입니다
            </p>
          </div>

          <div className="grid gap-8">
            {categories.map(category => (
              <div key={category}>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">
                  {category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {skills
                    .filter(skill => skill.category === category)
                    .map(skill => (
                      <SkillCard
                        key={skill.name}
                        name={skill.name}
                        icon={skill.icon}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
