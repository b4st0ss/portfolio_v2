import buzioLogo from '../assets/buzio.jpg';
import estgohLogo from '../assets/estgoh.jpg';
import ciscoLogo from '../assets/cisco.png';

export const getExperience = (t) => ({
    work: [],
    studies: [
        {
            id: 1,
            period: '2019 - 2022',
            title: t('data.studies.buzio.title'),
            role: t('data.studies.buzio.role'),
            description: t('data.studies.buzio.desc'),
            logo: buzioLogo,
        },
        {
            id: 2,
            period: '2022 - 2026',
            title: t('data.studies.estgoh.title'),
            role: t('data.studies.estgoh.role'),
            description: t('data.studies.estgoh.desc'),
            logo: estgohLogo,
        },
    ],
    certificates: [
        {
            id: 1,
            period: '2024',
            title: 'CCNA: Introduction to Networks',
            issuer: 'Cisco',
            category: 'Redes',
            logo: ciscoLogo,
            link: "https://drive.google.com/file/d/1MGGeU2Drmi5H72Fn7mHvAf8sFP3A8c17/view?usp=sharing"
        },
        {
            id: 2,
            period: '2025',
            title: 'CCNA: Switching, Routing, and Wireless Essentials',
            issuer: 'Cisco',
            category: 'Redes',
            logo: ciscoLogo,
            link: "https://drive.google.com/file/d/1eCBHpgKa1Ju4TPIPx4mQDpUdZTjGsqrO/view?usp=sharing"
        },
        {
            id: 3,
            period: '2026',
            title: 'Python Essentials 1',
            issuer: 'Cisco',
            category: 'Python',
            logo: ciscoLogo,
            link: "https://drive.google.com/file/d/1LD1iOJ_wAFTYOijkMsrcz8JMHqKw6bgc/view?usp=sharing"
        },
        {
            id: 4,
            period: '2026',
            title: 'Python Essentials 2',
            issuer: 'Cisco',
            category: 'Python',
            logo: ciscoLogo,
            link: "https://drive.google.com/file/d/1yr-Zo74ZCxJUbkugiM8h9IwpFJ9kcja3/view?usp=sharing"
        },
        {
            id: 5,
            period: '2026',
            title: 'Linux Essentials',
            issuer: 'Cisco',
            category: 'Linux',
            logo: ciscoLogo,
            link: "https://drive.google.com/file/d/1YxBVohl-sfAkqFqt_8nXU6FJCvwT-6cW/view?usp=sharing"
        },
    ]
});
