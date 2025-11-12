'use client';

import { useState } from 'react';
import { ChevronLeft, LucideIcon } from 'lucide-react';
import {
  Briefcase,
  Code,
  GraduationCap,
  Rocket,
  User,
} from 'lucide-react';

const FAQ_DATA = [
  {
    category: 'About Me',
    icon: User,
    questions: [
      {
        q: 'What is your background?',
        a: 'I have a unique background combining bioengineering and software development. I hold a Bachelor of Applied Science in Bioengineering from Jomo Kenyatta University and have completed intensive software engineering training at Moringa School.',
      },
      {
        q: 'What drives your work?',
        a: 'I\'m driven by innovation, curiosity, and a deep love for STEM. I\'m passionate about building solutions at the intersection of biology and technology, transforming ideas into tools that improve lives and shape the future.',
      },
      {
        q: 'What are your interests outside of work?',
        a: 'When I\'m not exploring science and tech, you\'ll find me hiking new trails or lost in a good book. I\'m always open to great book recommendations!',
      },
    ],
  },
  {
    category: 'Technical Skills',
    icon: Code,
    questions: [
      {
        q: 'What technologies do you work with?',
        a: 'I specialize in full-stack development with modern web technologies, blockchain development, generative AI, and prompt engineering. I have experience with both front-end and back-end development.',
      },
      {
        q: 'Do you have experience with Web3?',
        a: 'Yes! I\'m a Web3 enthusiast with expertise in blockchain technology. I\'m passionate about decentralized applications and the future of Web3.',
      },
      {
        q: 'What about AI and machine learning?',
        a: 'I have certifications in Applied AI Skills for Developers and specialize in Generative AI for Learning and Development, along with prompt engineering expertise.',
      },
    ],
  },
  {
    category: 'Work Experience',
    icon: Briefcase,
    questions: [
      {
        q: 'What kind of projects have you worked on?',
        a: 'As a freelance software developer, I build custom software solutions, work on full-stack development projects, and integrate Web3 and blockchain technologies. I also have experience in quality assurance and manufacturing from my industrial attachments.',
      },
      {
        q: 'Are you available for freelance work?',
        a: 'Yes! I\'m currently working as a freelance software developer and am open to new opportunities and collaborations. Feel free to reach out via email at ariri691@gmail.com.',
      },
      {
        q: 'What industries have you worked in?',
        a: 'I have diverse experience across technology, manufacturing (Pwani Oil Group), quality assurance (Intertek), and marketing (brand ambassador roles), giving me a unique perspective on various industries.',
      },
    ],
  },
  {
    category: 'Education',
    icon: GraduationCap,
    questions: [
      {
        q: 'What is your educational background?',
        a: 'I hold a Bachelor of Applied Science in Bioengineering and Biomedical Engineering from JKUAT. I\'ve also completed certifications in Software Engineering, Front-End Development, and Applied AI Skills for Developers.',
      },
      {
        q: 'Are you still learning?',
        a: 'Absolutely! I\'m a lifelong learner currently expanding my skills in AI development. Most recently, I completed the Applied AI Skills for Developers certification at Moringa School.',
      },
      {
        q: 'What makes your educational background unique?',
        a: 'My combination of bioengineering and software engineering education gives me a unique perspective on how technology can be applied to solve real-world problems in healthcare, biotechnology, and beyond.',
      },
    ],
  },
  {
    category: 'Collaboration',
    icon: Rocket,
    questions: [
      {
        q: 'How can we work together?',
        a: 'I\'m always open to new opportunities! Whether it\'s freelance projects, full-time positions, or collaborations on innovative ideas, feel free to reach out via email or LinkedIn.',
      },
      {
        q: 'What kind of projects interest you?',
        a: 'I\'m particularly interested in projects at the intersection of biology and technology, Web3 applications, AI-powered solutions, and any innovative ideas that aim to improve lives and shape the future.',
      },
      {
        q: 'Do you work remotely?',
        a: 'Yes! I\'m based in Nairobi, Kenya, but I work with clients globally as a freelance developer. I\'m comfortable with remote collaboration and have experience working with distributed teams.',
      },
    ],
  },
];

export default function HelpFAQPreview() {
  const [view, setView] = useState('categories');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const handleCategoryClick = (index) => {
    setSelectedCategory(index);
    setView('questions');
    setExpandedQuestion(null);
  };

  const handleQuestionClick = (index) => {
    setExpandedQuestion(expandedQuestion === index ? null : index);
  };

  const handleBack = () => {
    setView('categories');
    setSelectedCategory(null);
    setExpandedQuestion(null);
  };

  const currentCategory = selectedCategory !== null ? FAQ_DATA[selectedCategory] : null;

  return (
    <div>
      {/* Categories View */}
      {view === 'categories' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQ_DATA.map((category, index) => {
            const Icon = category.icon;
            return (
              <button
                key={index}
                onClick={() => handleCategoryClick(index)}
                className="text-left bg-black/50 hover:bg-yellow-400/10 border border-yellow-400/30 hover:border-yellow-400/60 rounded-xl p-5 transition-all group relative overflow-hidden"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all duration-300" />
                
                <div className="relative flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400/20 group-hover:border-yellow-400/50 transition-all">
                    <Icon className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold mb-1 group-hover:text-yellow-400 transition-colors">
                      {category.category}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {category.questions.length} question{category.questions.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Questions View */}
      {view === 'questions' && currentCategory && (
        <div>
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors mb-6"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-semibold">Back to categories</span>
          </button>

          {/* Category Title */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              {currentCategory.category}
            </h3>
            <p className="text-gray-300 text-sm">
              Select a question to view the answer
            </p>
          </div>

          {/* Questions List */}
          <div className="space-y-3">
            {currentCategory.questions.map((question, index) => (
              <div
                key={index}
                className="bg-black/50 hover:bg-yellow-400/10 border border-yellow-400/30 hover:border-yellow-400/60 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => handleQuestionClick(index)}
                  className="w-full text-left p-4 flex items-start justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 transition-colors ${
                      expandedQuestion === index 
                        ? 'bg-yellow-400' 
                        : 'bg-gray-500 group-hover:bg-yellow-400/50'
                    }`} />
                    <p className={`text-sm transition-colors ${
                      expandedQuestion === index 
                        ? 'text-yellow-400 font-semibold' 
                        : 'text-white group-hover:text-yellow-400'
                    }`}>
                      {question.q}
                    </p>
                  </div>
                  <div
                    className={`flex-shrink-0 mt-1 transition-transform duration-200 ${
                      expandedQuestion === index ? 'rotate-180' : ''
                    }`}
                  >
                    <ChevronLeft className={`w-4 h-4 -rotate-90 transition-colors ${
                      expandedQuestion === index 
                        ? 'text-yellow-400' 
                        : 'text-gray-500 group-hover:text-yellow-400'
                    }`} />
                  </div>
                </button>
                
                {/* Answer Dropdown */}
                {expandedQuestion === index && (
                  <div className="px-4 pb-4 pt-0">
                    <div className="pl-5 pt-2 border-l-2 border-yellow-400/30">
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {question.a}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-yellow-400/20">
            <p className="text-gray-300 text-sm text-center">
              Still have questions?{' '}
              <a 
                href="mailto:ariri691@gmail.com" 
                className="text-yellow-400 hover:text-yellow-300 underline font-semibold"
              >
                ariri691@gmail.com
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}