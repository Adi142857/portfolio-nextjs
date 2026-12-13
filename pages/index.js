import Head from 'next/head';
import Layout from '../components/Layout';
import CodingProfiles from '../components/CodingProfiles';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiExternalLink, FiDownload } from 'react-icons/fi';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

const GITHUB_URL = 'https://github.com/Adi142857';
const LINKEDIN_URL = 'https://www.linkedin.com/in/aditya-ramakrishnan-49bb831a9/';

const SITE_TITLE = 'Aditya Ramakrishnan – Software Development Engineer';
const SITE_DESCRIPTION =
    'Backend-focused Software Development Engineer building scalable microservices with Java, Spring Boot, Node.js and distributed systems.';

// Shared props for links that open in a new tab
const external = { target: '_blank', rel: 'noopener noreferrer' };

const skillGroups = [
    { title: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'Kotlin', 'C++'] },
    { title: 'Backend', items: ['Spring Boot', 'Spring Security', 'Node.js', 'NestJS', 'Express', 'FastAPI', 'REST APIs'] },
    { title: 'Data & Messaging', items: ['MySQL', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'] },
    { title: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'AWS EC2', 'GCP', 'Cloudflare Workers', 'Maven'] },
    { title: 'AI & Agents', items: ['LangGraph', 'LangChain', 'LLM workflows'] },
    { title: 'Frontend & Mobile', items: ['React', 'Next.js', 'Vue', 'Tailwind CSS', 'Jetpack Compose'] },
];

const projects = [
    {
        name: 'TraceLens',
        tagline: 'AI-powered incident investigation',
        status: 'MVP',
        tech: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'TypeScript', 'Cloudflare Agents'],
        points: [
            'Turns a natural-language question like "Why did checkout latency spike?" into a structured investigation over logs and metrics.',
            'LangGraph workflow coordinates evidence collection, LLM analysis with a deterministic fallback, and an evidence-backed report.',
            'Cloudflare Workers and Durable Objects handle the API and agent sessions; a Python FastAPI engine owns the investigation logic.',
        ],
        source: `${GITHUB_URL}/tracelens`,
    },
    {
        name: 'Offline UPI Mesh',
        tagline: 'Offline payment mesh simulation',
        status: 'Educational',
        tech: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'H2', 'Thymeleaf', 'JUnit'],
        points: [
            'Simulates offline devices exchanging hybrid-encrypted payment packets through gossip rounds with packet TTL.',
            'Settlement bridge with duplicate-packet detection and idempotent processing, backed by concurrency tests.',
            'Thymeleaf dashboard to inspect the mesh, packets and settled transactions.',
        ],
        source: `${GITHUB_URL}/upi-offgrid`,
    },
    {
        name: 'Nexora',
        tagline: 'Order intelligence Android app',
        tech: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Room', 'SQLCipher', 'WorkManager'],
        points: [
            'Clean Architecture across 5 layers with use-case driven domain logic and state-machine validated order transitions.',
            'AES-256 encrypted database (SQLCipher), field-level AES-GCM via Android Keystore, and PII redaction before LLM prompts.',
            'Reactive Room + Flow order feed, TTL-bound LRU cache, and background sync with exponential back-off.',
        ],
        source: `${GITHUB_URL}/nexora`,
    },
    {
        name: 'E-commerce Backend',
        tagline: 'Secure REST API',
        tech: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'MySQL'],
        points: [
            'Stateless JWT authentication with a custom Spring Security filter for register and login flows.',
            'Product CRUD endpoints with request validation, DTOs and centralized exception handling.',
        ],
        source: `${GITHUB_URL}/ecommercebackend`,
    },
    {
        name: 'Memento',
        tagline: 'Social media platform',
        tech: ['React', 'Node.js', 'Express', 'MongoDB'],
        points: [
            'Implemented JWT & bcrypt authentication; zero data breaches in beta.',
            'Pagination & real-time updates improved engagement by 30%.',
        ],
        source: `${GITHUB_URL}/Memento`,
        demo: 'https://create-memento.netlify.app/',
    },
    {
        name: 'Preowned',
        tagline: 'Marketplace app',
        tech: ['Vue', 'Node.js', 'NoSQL'],
        points: [
            'Enabled seamless listing, browsing & purchase of 100+ items.',
            'Kept average page load under 1.5 s and maintained 99.9% uptime.',
        ],
        source: `${GITHUB_URL}/preowned-`,
        demo: 'https://preowned.netlify.app/',
    },
];

const experience = [
    {
        company: 'Cimpress (WIRmachenDRUCK)',
        role: 'Software Development Engineer',
        period: 'Jan 2026 – Present',
        location: 'Remote',
        points: [
            'Built and optimized scalable backend services using Node.js, improving API response times by 30%.',
            'Worked on enterprise order-processing workflows and product configuration systems handling thousands of daily transactions.',
            'Contributed to backend architecture improvements involving microservices, caching, and distributed systems.',
            'Worked on checkout-related microservice flows using Java, Spring Boot, REST APIs, and Maven for order processing and payment workflows.',
        ],
    },
    {
        company: 'Reliance Jio',
        role: 'Software Development Engineer',
        period: 'Jul 2023 – Dec 2025',
        location: 'Ghansoli, India',
        points: [
            'Built and maintained scalable backend microservices using Java Spring Boot, Node.js, TypeScript, and NestJS supporting 10K+ devices.',
            'Developed RESTful APIs and backend services for the JioCloudPC SMB platform using distributed microservice architecture.',
            'Worked on Spring Boot and Maven-based services involving authentication, device management, and workflow processing.',
            'Designed a real-time pub/sub system using SocketCluster supporting 1M+ concurrent users.',
            'Reduced API response time from 2–3 seconds to 500 ms through indexing, query optimization, and payload tuning.',
            'Implemented Redis caching to improve application performance and reduce database load.',
            'Built scalable microservices handling 195K+ transactions for campaign and engagement workflows.',
            'Worked with SQL, MongoDB, REST APIs, caching, and distributed backend systems in enterprise-scale applications.',
        ],
    },
];

const socials = [
    { href: GITHUB_URL, label: 'GitHub', Icon: FaGithub },
    { href: LINKEDIN_URL, label: 'LinkedIn', Icon: FaLinkedin },
    { href: 'https://leetcode.com/u/Aditya-ce/', label: 'LeetCode', Icon: SiLeetcode },
    { href: 'https://www.codechef.com/users/adityaramce', label: 'CodeChef', Icon: SiCodechef },
];

const Tag = ({ children }) => (
    <li className="rounded-full border border-gray-200 dark:border-gray-700 px-2.5 py-0.5 text-xs text-gray-600 dark:text-gray-300">
        {children}
    </li>
);

const ProjectCard = ({ project }) => (
    <article className="flex flex-col rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/50 p-5 transition-colors hover:border-accent">
        <div className="flex items-start justify-between gap-3">
            <div>
                <h3 className="text-lg font-semibold mb-0">{project.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{project.tagline}</p>
            </div>
            {project.status && (
                <span className="shrink-0 rounded bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                    {project.status}
                </span>
            )}
        </div>

        <ul className="mt-3 ml-4 list-disc space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
            {project.points.map(point => (
                <li key={point}>{point}</li>
            ))}
        </ul>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
            {project.tech.map(t => (
                <Tag key={t}>{t}</Tag>
            ))}
        </ul>

        <div className="mt-auto flex gap-5 pt-4 text-sm font-medium">
            <a href={project.source} {...external} className="inline-flex items-center gap-1.5 text-accent">
                <FaGithub aria-hidden="true" /> Source
            </a>
            {project.demo && (
                <a href={project.demo} {...external} className="inline-flex items-center gap-1.5 text-accent">
                    <FiExternalLink aria-hidden="true" /> Live demo
                </a>
            )}
        </div>
    </article>
);

export default function Home() {
    return (
        <Layout>
            <Head>
                <title>{SITE_TITLE}</title>
                <meta name="description" content={SITE_DESCRIPTION} />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={SITE_TITLE} />
                <meta property="og:description" content={SITE_DESCRIPTION} />
                <meta property="og:image" content="/profile.png" />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:site" content="@AdityaRamakri12" />
            </Head>

            <section id="about" className="scroll-mt-24">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                    <img
                        src="/profile.png"
                        alt="Aditya Ramakrishnan"
                        className="w-28 sm:w-32 md:w-40 lg:w-48 aspect-square rounded-full object-cover shadow-lg shrink-0"
                    />
                    <div className="text-left">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-1">Aditya Ramakrishnan</h1>
                        <p className="text-base sm:text-lg font-medium text-accent">
                            Software Development Engineer · Backend &amp; Distributed Systems
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Mumbai, India</p>

                        <div className="prose-sm sm:prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 mt-4">
                            <p>
                                I am a Software Development Engineer who loves turning complex
                                challenges into elegant, user-centric products.
                                With a strong foundation in backend development
                                and a data-driven mindset, I aim to ship code that is both
                                performant and delightful. Outside work I experiment with AI agents
                                for incident investigation, offline payment meshes and secure Android apps.
                            </p>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-start gap-3">
                            <a
                                href="#projects"
                                className="rounded-md bg-accent px-4 py-2 text-sm font-medium !text-white dark:!text-gray-900 hover:opacity-90 hover:no-underline"
                            >
                                View projects
                            </a>
                            <a
                                href="/Aditya_Resume.pdf"
                                download
                                className="inline-flex items-center gap-2 rounded-md border border-accent px-4 py-2 text-sm font-medium hover:bg-accent/10 hover:no-underline"
                            >
                                <FiDownload aria-hidden="true" /> Resume
                            </a>
                            <div className="flex gap-4 text-xl ml-1">
                                {socials.slice(0, 2).map(({ href, label, Icon }) => (
                                    <a key={label} href={href} {...external} aria-label={label} className="text-gray-700 dark:text-gray-300 hover:text-accent transition-colors">
                                        <Icon />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="skills" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Skills</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {skillGroups.map(group => (
                        <div key={group.title}>
                            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                                {group.title}
                            </h3>
                            <ul className="flex flex-wrap gap-1.5">
                                {group.items.map(item => (
                                    <Tag key={item}>{item}</Tag>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="experience" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Experience</h2>
                <div className="space-y-8">
                    {experience.map(job => (
                        <article key={job.company} className="border-l-2 border-accent/40 pl-4">
                            <h3 className="font-semibold mb-0">
                                {job.role} · <span className="text-accent">{job.company}</span>
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {job.period} · {job.location}
                            </p>
                            <ul className="mt-2 space-y-2 list-disc ml-4 text-gray-700 dark:text-gray-300">
                                {job.points.map(point => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="projects" className="space-y-6 md:space-y-8 scroll-mt-24">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-2xl sm:text-3xl font-bold">Projects</h2>
                    <a href={`${GITHUB_URL}?tab=repositories`} {...external} className="inline-flex items-center gap-1.5 text-sm font-medium">
                        All repositories <FiExternalLink aria-hidden="true" />
                    </a>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map(project => (
                        <ProjectCard key={project.name} project={project} />
                    ))}
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <CodingProfiles />

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="contact" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Contact</h2>
                <p className="text-gray-700 dark:text-gray-300">
                    The quickest way to reach me is email:&nbsp;
                    <a href="mailto:adityaramce@gmail.com" className="text-accent hover:underline">
                        adityaramce@gmail.com
                    </a>
                </p>

                <div className="flex gap-6 text-2xl">
                    {socials.map(({ href, label, Icon }) => (
                        <a key={label} href={href} {...external} aria-label={label} className="text-gray-700 dark:text-gray-300 hover:text-accent transition-colors">
                            <Icon />
                        </a>
                    ))}
                </div>

                <p>
                    <a href="/Aditya_Resume.pdf" download className="inline-flex items-center gap-2 text-accent hover:underline">
                        <FiDownload aria-hidden="true" /> Download my resume
                    </a>
                </p>
            </section>
        </Layout>
    );
}
