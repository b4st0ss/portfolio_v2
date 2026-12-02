import getterImg1 from '../assets/getter.png'
import getterImg2 from '../assets/getter2.png'
import getterImg3 from '../assets/getter3.png'
import portfolioImg1 from '../assets/portfolio1.png'
import portfolioImg2 from '../assets/portfolio2.png'
import portfolioImg3 from '../assets/portfolio3.png'

export const getProjects = (t) => [
    {
        id: 1,
        title: t('data.projects.getter.title'),
        description: t('data.projects.getter.desc'),
        image: [getterImg1, getterImg2, getterImg3],
        link: 'https://github.com/b4st0ss/projetoFinalLei',
        tags: ['Vue.js', 'SpringBoot', 'Tailwindcss', 'PostgreSQL']
    },
    {
        id: 2,
        title: t('data.projects.portfolio.title'),
        description: t('data.projects.portfolio.desc'),
        image: [portfolioImg1, portfolioImg2, portfolioImg3],
        link: '/',
        tags: ['React.js', 'Tailwindcss', 'Vercel']
    }
];