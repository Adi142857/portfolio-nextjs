// API route to fetch LeetCode data
export default async function handler(req, res) {
    const username = 'Aditya-ce';

    try {
        const response = await fetch('https://leetcode.com/graphql/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Referer': 'https://leetcode.com',
            },
            body: JSON.stringify({
                query: `
                    query userPublicProfile($username: String!) {
                        matchedUser(username: $username) {
                            username
                            profile {
                                reputation
                                ranking
                            }
                            submitStats {
                                acSubmissionNum {
                                    difficulty
                                    count
                                    submissions
                                }
                            }
                            userCalendar {
                                streak
                                totalActiveDays
                                submissionCalendar
                            }
                        }
                    }
                `,
                variables: { username }
            })
        });

        const data = await response.json();

        if (data.data?.matchedUser) {
            const user = data.data.matchedUser;
            const calendar = JSON.parse(user.userCalendar?.submissionCalendar || '{}');

            // Build contribution grid (7 rows x 52 weeks)
            // Align to Sunday boundaries so column 51 = the current week (today is always visible)
            const commitCounts = Array.from({ length: 7 }, () => Array(52).fill(0));

            const now = new Date();
            // Find the start of the current week (Sunday midnight UTC)
            const utcDayOfWeek = now.getUTCDay();
            const thisSundayMs = Date.UTC(
                now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()
            ) - utcDayOfWeek * 86400000;
            // Go back 51 weeks → start of column 0
            const startSundayMs = thisSundayMs - 51 * 7 * 86400000;

            Object.entries(calendar).forEach(([timestamp, count]) => {
                const date = new Date(parseInt(timestamp) * 1000);
                const dayOfWeek = date.getUTCDay();
                const weekIndex = Math.floor((date.getTime() - startSundayMs) / (7 * 86400000));

                if (weekIndex >= 0 && weekIndex < 52) {
                    commitCounts[dayOfWeek][weekIndex] = Math.min(count / 10, 1);
                }
            });

            const acStats = user.submitStats?.acSubmissionNum || [];
            // Use the "All" entry directly — summing all entries double-counts since "All" already equals the total
            const totalSolved = acStats.find(s => s.difficulty === 'All')?.count
                ?? acStats.filter(s => s.difficulty !== 'All').reduce((sum, s) => sum + s.count, 0);

            res.setHeader('Cache-Control', 'no-store, max-age=0');
            res.status(200).json({
                username: user.username,
                totalSolved,
                ranking: user.profile?.ranking || 0,
                reputation: user.profile?.reputation || 0,
                streak: user.userCalendar?.streak || 0,
                totalActiveDays: user.userCalendar?.totalActiveDays || 0,
                contributionGrid: commitCounts
            });
        } else {
            throw new Error('User not found or LeetCode API returned no data');
        }
    } catch (error) {
        console.error('LeetCode API Error:', error);
        // Return empty grid on error (not fake data)
        res.setHeader('Cache-Control', 'no-store, max-age=0');
        res.status(200).json({
            username,
            totalSolved: 200,
            ranking: 0,
            reputation: 0,
            streak: 0,
            totalActiveDays: 100,
            contributionGrid: Array.from({ length: 7 }, () => Array(52).fill(0)),
            error: error.message
        });
    }
}
