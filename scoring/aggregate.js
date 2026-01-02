export function aggregateResults(results) {
  const users = {};

  for (const r of results) {
    const user = r.author;
    if (!users[user]) {
      users[user] = {
        commits: 0,
        totalScore: 0,
        strengths: {},
        weaknesses: {}
      };
    }

    users[user].commits++;
    users[user].totalScore += r.aiResult.score;

    r.aiResult.positives.forEach(p => {
      users[user].strengths[p] = (users[user].strengths[p] || 0) + 1;
    });

    r.aiResult.negatives.forEach(n => {
      users[user].weaknesses[n] = (users[user].weaknesses[n] || 0) + 1;
    });
  }

  return Object.entries(users).map(([user, data]) => ({
    user,
    avgScore: data.totalScore / data.commits,
    strengths: Object.keys(data.strengths),
    weaknesses: Object.keys(data.weaknesses)
  }));
}
