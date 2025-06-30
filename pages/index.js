import Layout from '../components/Layout';
import Link from 'next/link';
import { FaGithub, FaInstagram, FaLinkedin  } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export default function Home() {
    return (
        <Layout>
            <section id="about" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">About</h2>
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
                    <img
                        src="/profile.png"
                        alt="Aditya Ramakrishnan profile photo"
                        className="w-28 sm:w-32 md:w-40 lg:w-48 aspect-square rounded-full object-cover shadow-lg shrink-0"
                    />
                    <div className="prose-sm sm:prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p>
                            I am a Software Development Engineer who loves turning complex
                            challenges into elegant, user-centric products. My work spans high-throughput real-time services,
                            OTT gamification at scale, cloud and devops.
                        </p>
                        <p>
                            Equipped with full-stack skills (React, Node, TypeScript), infrastructure know-how
                            (Docker, Kubernetes, AWS &amp; GCP) and a data-driven mindset, I aim to ship code that is both
                            performant and delightful.
                        </p>
                    </div>
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="skills" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Skills</h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 text-gray-700 dark:text-gray-300 list-disc list-inside">
                    <li>JavaScript / TypeScript</li>
                    <li>C++</li>
                    <li>React&nbsp;/ Next.js</li>
                    <li>Node.js / Express</li>
                    <li>Vue.js</li>
                    <li>Tailwind CSS</li>
                    <li>Docker &amp; Kubernetes</li>
                    <li>Redis / RabbitMQ / Kafka</li>
                    <li>AWS EC2 &amp; GCP</li>
                </ul>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="experience" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Experience</h2>
                <div className="space-y-6">
                    <article>
                        <h3 className="font-semibold">Reliance Jio – Software Development Engineer</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Oct&nbsp;2023 – Present · Ghansoli, India</p>
                        <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                            <li>Contributed to building <strong>JioCloudPC</strong>, a cloud-based virtual PC deployed on 10K+ devices, developed 40+ backend APIs &amp; a custom CMS.</li>
                            <li>Enhanced <strong>JioEngage</strong> OTT gamification, adding real-time pub/sub games that drove 100K+ MAUs.</li>
                            <li>Introduced RabbitMQ &amp; Redis clusters, cutting response times by 25 % and infra cost by 30 %.</li>
                            <li>Optimised APIs from 5-6 s to &lt;500 ms, achieving 4 K RPS in k6 load tests.</li>
                        </ul>
                    </article>
                </div>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="projects" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Projects</h2>
                <ul className="space-y-6">
                    <li>
                        <p className="font-semibold">
                            Memento&nbsp;– Social media platform <span className="text-sm text-gray-500">(React, Node, Express, MongoDB)</span>
                        </p>
                        <ul className="ml-4 mt-1 list-disc text-sm space-y-1 text-gray-700 dark:text-gray-300">
                            <li>Implemented JWT &amp; bcrypt authentication; zero data breaches in beta.</li>
                            <li>Pagination &amp; real-time updates improved engagement by 30 %.</li>
                        </ul>
                        <div className="mt-1 flex gap-4 text-sm">
                            <Link href="https://github.com/Adi142857" target="_blank" className="text-accent hover:underline">
                                Source
                            </Link>
                            <span>|</span>
                            <Link href="https://create-memento.netlify.app/" target="_blank" className="text-accent hover:underline">
                                Demo
                            </Link>
                        </div>
                    </li>
                    <li>
                        <p className="font-semibold">
                            Preowned&nbsp;– Marketplace app <span className="text-sm text-gray-500">(Vue, Node, NoSQL)</span>
                        </p>
                        <ul className="ml-4 mt-1 list-disc text-sm space-y-1 text-gray-700 dark:text-gray-300">
                            <li>Enabled seamless listing, browsing &amp; purchase of 100+ items.</li>
                            <li>Kept average page load under 1.5&nbsp;s and maintained 99.9&nbsp;% uptime.</li>
                        </ul>
                        <div className="mt-1 flex gap-4 text-sm">
                            <Link href="https://github.com/Adi142857" target="_blank" className="text-accent hover:underline">
                                Source
                            </Link>
                            <span>|</span>
                            <Link href="https://preowned.netlify.app/" target="_blank" className="text-accent hover:underline">
                                Demo
                            </Link>
                        </div>
                    </li>
                </ul>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="contact" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Contact</h2>
                <p className="text-gray-700 dark:text-gray-300">
                    Email:&nbsp;
                    <a href="mailto:adityaramce@gmail.com" className="text-accent hover:underline">
                        adityaramce@gmail.com
                    </a>
                </p>

                <div className="flex gap-6 text-2xl">
                    <Link href="https://github.com/Adi142857" target="_blank" aria-label="GitHub" className="hover:text-accent transition-colors">
                        <FaGithub />
                    </Link>
                    <Link href="https://leetcode.com/u/Aditya-ce/" target="_blank" aria-label="LeetCode" className="hover:text-accent transition-colors">
                        <SiLeetcode />
                    </Link>
                    <Link href="https://www.codechef.com/users/adityaramce" target="_blank" aria-label="CodeChef" className="hover:text-accent transition-colors">
                        <SiCodechef />
                    </Link>
                    <Link href="https://www.linkedin.com/in/aditya-ramakrishnan-49bb831a9/" target="_blank" aria-label="LinkedIn" className="hover:text-accent transition-colors">
                        <FaLinkedin />
                    </Link>
                </div>

                <p>
                    <a href="/Aditya_Resume.pdf" download className="text-accent hover:underline">
                        Download My Resume
                    </a>
                </p>
            </section>
        </Layout>
    );
} 