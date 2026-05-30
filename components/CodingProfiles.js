import Link from 'next/link';
import { FaGithub } from 'react-icons/fa';
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import { useState, useEffect, useMemo } from 'react';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Pre-compute week dates (52 weeks, index 0 = oldest, 51 = most recent)
// Column 51 is always the CURRENT week so today is always visible.
// Uses UTC noon to avoid local-timezone date shifts in tooltip formatting.
function getWeekDates() {
    const now = new Date();
    // Find this week's Sunday at noon UTC
    const utcDayOfWeek = now.getUTCDay(); // 0=Sun … 6=Sat
    const thisSundayMs = Date.UTC(
        now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12, 0, 0
    ) - utcDayOfWeek * 86400000;
    // Go back 51 weeks → the Sunday that starts column 0
    const startSundayMs = thisSundayMs - 51 * 7 * 86400000;
    return Array.from({ length: 52 }, (_, i) =>
        new Date(startSundayMs + i * 7 * 86400000)
    );
}

// Compute which week columns are the first week of a new month
function getMonthLabels(weekDates) {
    const labels = [];
    let lastMonth = -1;
    weekDates.forEach((date, weekIndex) => {
        const month = date.getUTCMonth();
        if (month !== lastMonth) {
            // Only add label if there's enough room (at least 2 weeks of space)
            if (weekIndex === 0 || weekIndex > labels[labels.length - 1]?.weekIndex + 2) {
                labels.push({ weekIndex, label: MONTH_NAMES[month] });
            }
            lastMonth = month;
        }
    });
    return labels;
}

const ContributionGraph = ({ grid, weekDates, monthLabels }) => {
    const CELL_SIZE = 12;   // px (w-3 h-3)
    const GAP = 4;          // px (gap-1)
    const CELL_STRIDE = CELL_SIZE + GAP;

    return (
        <div className="overflow-x-auto">
            <div style={{ minWidth: 52 * CELL_STRIDE + 'px' }}>
                {/* Grid rows — one per day of week, no day labels */}
                <div className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, dayRow) => (
                        <div key={dayRow} className="flex gap-1">
                            {Array.from({ length: 52 }).map((_, weekCol) => {
                                const intensity = grid[dayRow]?.[weekCol] ?? 0;

                                const weekDate = weekDates[weekCol];
                                const cellDate = weekDate
                                    ? new Date(weekDate.getTime() + dayRow * 24 * 60 * 60 * 1000)
                                    : null;
                                const dateStr = cellDate
                                    ? cellDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
                                    : `Week ${weekCol + 1}`;
                                const tooltipText = intensity > 0
                                    ? `Active on ${dateStr}`
                                    : `No activity on ${dateStr}`;

                                const cellStyle = intensity > 0
                                    ? {
                                        backgroundColor: `rgba(52, 211, 153, ${0.2 + intensity * 0.8})`,
                                        boxShadow: intensity > 0.7 ? '0 0 4px rgba(52, 211, 153, 0.5)' : 'none'
                                    }
                                    : undefined;

                                return (
                                    <div
                                        key={`${dayRow}-${weekCol}`}
                                        className={`w-3 h-3 rounded-sm transition-all duration-200 group-hover:scale-110 cursor-pointer shrink-0 ${intensity > 0 ? '' : 'bg-gray-200 dark:bg-gray-700'
                                            }`}
                                        style={cellStyle}
                                        title={tooltipText}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* Month labels row — BELOW the grid, matching GitHub style */}
                <div className="relative h-4 mt-1">
                    {monthLabels.map(({ weekIndex, label }) => (
                        <span
                            key={label + weekIndex}
                            className="absolute select-none text-gray-400 dark:text-gray-500"
                            style={{ left: weekIndex * CELL_STRIDE + 'px', fontSize: '10px', lineHeight: '16px' }}
                        >
                            {label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CodingProfiles = () => {
    const [profileData, setProfileData] = useState({
        github: null,
        leetcode: null,
        geeksforgeeks: null,
        loading: true
    });

    // Pre-compute week dates once (stable across renders)
    const weekDates = useMemo(() => getWeekDates(), []);
    const monthLabels = useMemo(() => getMonthLabels(weekDates), [weekDates]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [githubRes, leetcodeRes, gfgRes] = await Promise.all([
                    fetch('/api/github'),
                    fetch('/api/leetcode'),
                    fetch('/api/geeksforgeeks')
                ]);

                const github = await githubRes.json();
                const leetcode = await leetcodeRes.json();
                const geeksforgeeks = await gfgRes.json();

                setProfileData({ github, leetcode, geeksforgeeks, loading: false });
            } catch (error) {
                console.error('Error fetching profile data:', error);
                setProfileData(prev => ({ ...prev, loading: false }));
            }
        };

        fetchData();
    }, []);

    const profiles = [
        {
            name: 'LeetCode',
            icon: SiLeetcode,
            username: 'Aditya-ce',
            url: 'https://leetcode.com/u/Aditya-ce/',
            color: 'from-green-400 to-emerald-600',
            iconColor: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-white dark:bg-gray-900/50',
            //   description: 'Algorithm & Data Structure Practice',
            data: profileData.leetcode,
            getStats: (data) => ({ label: 'Problems Solved', value: data?.totalSolved?.toString() || '200+' }),
        },
        {
            name: 'GitHub',
            icon: FaGithub,
            username: 'Adi142857',
            url: 'https://github.com/Adi142857',
            color: 'from-green-400 to-emerald-600',
            iconColor: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-white dark:bg-gray-900/50',
            //   description: 'Open Source & Personal Projects',
            data: profileData.github,
            getStats: (data) => ({ label: 'Repositories', value: data?.publicRepos?.toString() || '15+' }),
        },
        {
            name: 'GeeksforGeeks',
            icon: SiGeeksforgeeks,
            username: 'erenmikasa143',
            url: 'https://www.geeksforgeeks.org/profile/erenmikasa143',
            color: 'from-green-400 to-emerald-600',
            iconColor: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-white dark:bg-gray-900/50',
            //   description: 'DSA & Interview Preparation',
            data: profileData.geeksforgeeks,
            getStats: (data) => ({ label: 'Problems Solved', value: data?.articles?.toString() || '50+' }),
        },
    ];

    return (
        <section id="profiles" className="space-y-6 md:space-y-8 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold">Coding Profiles</h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                Track my coding journey across multiple platforms with live contribution activity.
            </p>

            <div className="space-y-6">
                {profiles.map((profile) => {
                    const IconComponent = profile.icon;
                    const data = profile.data;
                    const stats = profile.getStats(data);
                    const grid = data?.contributionGrid || Array.from({ length: 7 }, () => Array(52).fill(0));

                    return (
                        <Link
                            key={profile.name}
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block relative"
                        >
                            <div className={`relative ${profile.bgColor} border border-gray-200 dark:border-gray-700 rounded-lg p-5 md:p-6`}>

                                {/* Header */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2.5 rounded-lg ${profile.bgColor}`}>
                                            <IconComponent className={`text-xl md:text-2xl ${profile.iconColor}`} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                                {profile.name}
                                            </h3>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                @{profile.username}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-gray-400">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                    {profile.description}
                                </p>

                                {/* Contribution graph with month labels */}
                                <div className="mb-4">
                                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-2">
                                        Contribution Activity — Past 12 Months
                                    </p>
                                    {profileData.loading && !data ? (
                                        // Loading skeleton
                                        <div className="space-y-1">
                                            {Array.from({ length: 7 }).map((_, r) => (
                                                <div key={r} className="flex gap-1">
                                                    <div className="w-[22px] shrink-0" />
                                                    {Array.from({ length: 52 }).map((_, c) => (
                                                        <div key={c} className="w-3 h-3 rounded-sm bg-gray-200 dark:bg-gray-700 animate-pulse shrink-0" />
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <ContributionGraph
                                            grid={grid}
                                            weekDates={weekDates}
                                            monthLabels={monthLabels}
                                        />
                                    )}
                                </div>

                                {/* Stats */}
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {stats.label}
                                    </p>
                                    <p className="text-lg font-bold text-accent">
                                        {profileData.loading && !data ? '...' : stats.value}
                                    </p>
                                </div>


                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="mt-8 p-4 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium mb-2">Contribution Activity</p>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Less</span>
                    <div className="w-3 h-3 rounded-sm bg-gray-200 dark:bg-gray-700" />
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(52,211,153,0.36)' }} />
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(52,211,153,0.56)' }} />
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(52,211,153,0.76)' }} />
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(52,211,153,1)', boxShadow: '0 0 4px rgba(52,211,153,0.5)' }} />
                    <span className="text-xs text-gray-500 dark:text-gray-400">More</span>
                </div>
            </div>
        </section>
    );
};

export default CodingProfiles;
