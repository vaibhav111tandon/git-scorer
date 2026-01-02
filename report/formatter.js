export function formatReport(users) {
  return users
    .sort((a, b) => b.avgScore - a.avgScore)
    .map((u, i) => ({
      rank: i + 1,
      user: u.user,
      avgScore: Number(u.avgScore.toFixed(2)),
      strengths: u.strengths,
      weaknesses: u.weaknesses
    }));
}
