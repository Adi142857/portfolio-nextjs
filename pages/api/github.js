// API route to fetch GitHub contribution data by scraping the public profile page
// GitHub renders data-date and data-level (0-4) in HTML, accessible without auth
export default async function handler(req, res) {
    const username = 'Adi142857';

    try {
        // Fetch the contributions tab HTML (works without login, same as incognito)
        const response = await fetch(
            `https://github.com/${username}?action=show&controller=profiles&tab=contributions&user_id=${username}`,
            {
                headers: {
                    'accept': 'text/html',
                    'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'x-requested-with': 'XMLHttpRequest',
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub returned ${response.status}`);
        }

        const html = await response.text();

        // Parse all ContributionCalendar-day cells
        // Each looks like: <td data-date="2026-02-28" data-level="2" ...>
        const cellRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
        // Also handle reversed attribute order
        const cellRegex2 = /data-level="([0-4])"[^>]*data-date="(\d{4}-\d{2}-\d{2})"/g;

        const contributions = new Map(); // date string -> level (0-4)

        let match;
        while ((match = cellRegex.exec(html)) !== null) {
            contributions.set(match[1], parseInt(match[2]));
        }
        // Try reversed order too
        while ((match = cellRegex2.exec(html)) !== null) {
            if (!contributions.has(match[2])) {
                contributions.set(match[2], parseInt(match[1]));
            }
        }

        if (contributions.size === 0) {
            throw new Error('No contribution cells found in HTML');
        }

        // Build grid: 7 rows (0=Sun..6=Sat) x 52 cols (0=oldest..51=most recent)
        // Align to Sunday boundaries so column 51 = the current week (today is always visible)
        const grid = Array.from({ length: 7 }, () => Array(52).fill(0));

        const now = new Date();
        const utcDayOfWeek = now.getUTCDay();
        const thisSundayMs = Date.UTC(
            now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()
        ) - utcDayOfWeek * 86400000;
        const startSundayMs = thisSundayMs - 51 * 7 * 86400000;

        contributions.forEach((level, dateStr) => {
            const date = new Date(dateStr + 'T12:00:00Z'); // noon UTC to avoid timezone flip
            const dayOfWeek = date.getUTCDay();
            const weekIndex = Math.floor((date.getTime() - startSundayMs) / (7 * 86400000));

            if (weekIndex >= 0 && weekIndex < 52) {
                // Normalize level 0-4 to 0-1
                grid[dayOfWeek][weekIndex] = level / 4;
            }
        });

        // Also fetch basic user info from API (no token needed for public data)
        let publicRepos = 0;
        let followers = 0;
        try {
            const userUrl = `https://api.github.com/users/${username}`;
            let userRes = await fetch(userUrl, {
                headers: process.env.GITHUB_TOKEN
                    ? { 'Authorization': `token ${process.env.GITHUB_TOKEN}` }
                    : {}
            });
            // An expired/invalid token returns 401 even for public data; retry anonymously
            if (userRes.status === 401 && process.env.GITHUB_TOKEN) {
                console.warn('GITHUB_TOKEN rejected (401); retrying without auth');
                userRes = await fetch(userUrl);
            }
            if (userRes.ok) {
                const userData = await userRes.json();
                publicRepos = userData.public_repos || 0;
                followers = userData.followers || 0;
            }
        } catch (_) { /* optional */ }

        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.status(200).json({
            username,
            publicRepos,
            followers,
            contributionGrid: grid,
            totalContributions: contributions.size
        });

    } catch (error) {
        console.error('GitHub scrape error:', error);
        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.status(200).json({
            username,
            publicRepos: 0,
            followers: 0,
            contributionGrid: Array.from({ length: 7 }, () => Array(52).fill(0)),
            error: error.message
        });
    }
}
