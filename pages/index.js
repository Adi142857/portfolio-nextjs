import Layout from '../components/Layout';
import CodingProfiles from '../components/CodingProfiles';
import Link from 'next/link';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export default function Home() {
    return (
        <Layout>
            <section id="about" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">About</h2>
                <div className="flex flex-col md:flex-row items-center md:items-center gap-6 md:gap-10">
                    <img
                        src="/profile.png"
                        alt="Aditya Ramakrishnan profile photo"
                        className="w-28 sm:w-32 md:w-40 lg:w-48 aspect-square rounded-full object-cover shadow-lg shrink-0"
                    />
                    <div className="prose-sm sm:prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p>
                            I am a Software Development Engineer who loves turning complex
                            challenges into elegant, user-centric products.
                            With a strong foundation in backend development
                            and a data-driven mindset, I aim to ship code that is both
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
                    <li>Java / C++</li>
                    <li>React&nbsp;/ Next.js</li>
                    <li>Node.js / Express</li>
                    <li>Spring Boot</li>
                    <li>MySQL / MongoDB</li>
                    <li>Tailwind CSS</li>
                    <li>Docker &amp; Kubernetes</li>
                    <li>Redis / RabbitMQ / Kafka</li>
                    <li>AWS EC2 &amp; GCP</li>
                </ul>
            </section>

            <hr className="my-12 border-gray-200 dark:border-gray-800" />

            <section id="experience" className="space-y-6 md:space-y-8 scroll-mt-24">
                <h2 className="text-2xl sm:text-3xl font-bold">Experience</h2>
                <div className="space-y-8">
                    <article>
                        <h3 className="font-semibold">Cimpress (WIRmachenDRUCK) – Software Development Engineer</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Jan&nbsp;2026 – Present · Remote</p>
                        <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                            <li>Built and optimized scalable backend services using Node.js, improving API response times by 30%.</li>
                            <li>Worked on enterprise order-processing workflows and product configuration systems handling thousands of daily transactions.</li>
                            <li>Contributed to backend architecture improvements involving microservices, caching, and distributed systems.</li>
                            <li>Worked on checkout-related microservice flows using Java, Spring Boot, REST APIs, and Maven for order processing and payment workflows.</li>
                        </ul>
                    </article>
                    <article>
                        <h3 className="font-semibold">Reliance Jio – Software Development Engineer</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Jul&nbsp;2023 – Dec&nbsp;2025 · Ghansoli, India</p>
                        <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                            <li>Built and maintained scalable backend microservices using Java Spring Boot, Node.js, TypeScript, and NestJS supporting 10K+ devices.</li>
                            <li>Developed RESTful APIs and backend services for the JioCloudPC SMB platform using distributed microservice architecture.</li>
                            <li>Worked on Spring Boot and Maven-based services involving authentication, device management, and workflow processing.</li>
                            <li>Designed a real-time pub/sub system using SocketCluster supporting 1M+ concurrent users.</li>
                            <li>Reduced API response time from 2–3 seconds to 500 ms through indexing, query optimization, and payload tuning.</li>
                            <li>Implemented Redis caching to improve application performance and reduce database load.</li>
                            <li>Built scalable microservices handling 195K+ transactions for campaign and engagement workflows.</li>
                            <li>Worked with SQL, MongoDB, REST APIs, caching, and distributed backend systems in enterprise-scale applications.</li>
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

            <CodingProfiles />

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