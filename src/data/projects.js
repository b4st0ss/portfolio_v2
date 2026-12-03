import getterImg1 from '../assets/getter.webp';
import getterImg2 from '../assets/getter2.png';
import getterImg3 from '../assets/getter3.png';
import portfolioImg1 from '../assets/portfolio1.webp';
import portfolioImg2 from '../assets/portfolio2.png';
import portfolioImg3 from '../assets/portfolio3.png';

export const getProjects = (t) => [
    {
        id: 1,
        title: t('data.projects.getter.title'),
        description: t('data.projects.getter.desc'),
        category: 'Web app / Full stack',
        image: [getterImg1, getterImg2, getterImg3],
        link: 'https://github.com/b4st0ss/projetoFinalLei',
        actionLabel: 'Ver no GitHub',
        tags: ['Vue.js', 'Spring Boot', 'Tailwind CSS', 'PostgreSQL'],
        inProgress: false,
    },
    {
        id: 2,
        title: t('data.projects.portfolio.title'),
        description: t('data.projects.portfolio.desc'),
        category: 'Website pessoal / Frontend',
        image: [portfolioImg1, portfolioImg2, portfolioImg3],
        link: 'https://github.com/b4st0ss/portfolio',
        actionLabel: 'Ver no GitHub',
        tags: ['React', 'Tailwind CSS', 'Vercel'],
        inProgress: false,
    },
    {
        id: 3,
        title: t('data.projects.nando.title'),
        description: t('data.projects.nando.desc'),
        category: 'Aplicação mobile',
        image: [],
        link: null,
        tags: ['React Native', 'FastAPI', 'GeminiAPI'],
        inProgress: true,
    },
];
