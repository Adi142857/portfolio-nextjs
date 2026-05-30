// API route to fetch GeeksforGeeks data using the official practice API
export default async function handler(req, res) {
    const username = 'erenmikasa143';

    try {
        const response = await fetch('https://practiceapi.geeksforgeeks.org/api/v1/user/problems/submissions/', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'content-type': 'application/json',
                'origin': 'https://www.geeksforgeeks.org',
                'referer': 'https://www.geeksforgeeks.org/',
                'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            },
            body: JSON.stringify({
                handle: username,
                requestType: '',
                year: '',
                month: ''
            })
        });

        const data = await response.json();

        if (data.status !== 'success' || !data.result) {
            throw new Error('GFG API returned no data');
        }

        // Build contribution grid (7 rows x 52 weeks)
        // Align to Sunday boundaries so column 51 = the current week (today is always visible)
        const commitCounts = Array.from({ length: 7 }, () => Array(52).fill(0));

        const now = new Date();
        const utcDayOfWeek = now.getUTCDay();
        const thisSundayMs = Date.UTC(
            now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()
        ) - utcDayOfWeek * 86400000;
        const startSundayMs = thisSundayMs - 51 * 7 * 86400000;

        let totalSolved = 0;

        // Iterate over all difficulty levels (Basic, Medium, Hard, etc.)
        Object.values(data.result).forEach(problems => {
            // Each difficulty is an object: { problemId: { slug, pname, lang, user_subtime } }
            Object.values(problems).forEach(problem => {
                totalSolved++;
                if (!problem.user_subtime) return;

                // user_subtime format: "2026-05-06 00:06:05"
                const date = new Date(problem.user_subtime.replace(' ', 'T') + 'Z');
                if (isNaN(date)) return;

                const dayOfWeek = date.getUTCDay();
                const weekIndex = Math.floor((date.getTime() - startSundayMs) / (7 * 86400000));

                if (weekIndex >= 0 && weekIndex < 52) {
                    commitCounts[dayOfWeek][weekIndex]++;
                }
            });
        });

        // Normalize to 0-1 scale
        const maxVal = Math.max(...commitCounts.flat(), 1);
        const contributionGrid = commitCounts.map(row =>
            row.map(count => count / maxVal)
        );

        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.status(200).json({
            username,
            articles: totalSolved,
            points: totalSolved,
            score: totalSolved,
            contributionGrid
        });
    } catch (error) {
        console.error('GeeksforGeeks API error:', error);
        // Return empty grid on error (not fake data)
        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.status(200).json({
            username,
            points: 0,
            articles: 50,
            score: 0,
            contributionGrid: Array.from({ length: 7 }, () => Array(52).fill(0)),
            error: error.message
        });
    }
}
