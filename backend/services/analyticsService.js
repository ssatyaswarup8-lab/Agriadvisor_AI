// --- Aggregate crop performance across a farm's history (Day 9) ---
export const computeCropPerformanceStats = (cropHistory) => {
  const grouped = {};

  cropHistory.forEach((entry) => {
    if (!grouped[entry.cropName]) {
      grouped[entry.cropName] = { cropName: entry.cropName, entries: 0, totalYield: 0, ratings: [] };
    }
    grouped[entry.cropName].entries += 1;
    if (entry.yieldAmount) grouped[entry.cropName].totalYield += entry.yieldAmount;
    if (entry.performanceRating) grouped[entry.cropName].ratings.push(entry.performanceRating);
  });

  const ratingScore = { Poor: 1, "Below Average": 2, Average: 3, Good: 4, Excellent: 5 };

  return Object.values(grouped).map((g) => ({
    cropName: g.cropName,
    timesGrown: g.entries,
    avgYield: g.entries ? Math.round((g.totalYield / g.entries) * 10) / 10 : 0,
    avgRatingScore: g.ratings.length
      ? Math.round((g.ratings.reduce((s, r) => s + (ratingScore[r] || 3), 0) / g.ratings.length) * 10) / 10
      : null,
  }));
};

// --- Track recommendation acceptance trends (Day 9) ---
export const computeRecommendationStats = (recommendations) => {
  const total = recommendations.length;
  const accepted = recommendations.filter((r) => r.status === "Accepted").length;
  const rejected = recommendations.filter((r) => r.status === "Rejected").length;

  const cropFrequency = {};
  recommendations.forEach((r) => {
    if (r.recommendedCrop) {
      cropFrequency[r.recommendedCrop] = (cropFrequency[r.recommendedCrop] || 0) + 1;
    }
  });

  return {
    total,
    accepted,
    rejected,
    pending: total - accepted - rejected,
    mostRecommendedCrops: Object.entries(cropFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([cropName, count]) => ({ cropName, count })),
  };
};

// --- Yield trend over time per crop, for line charts (Day 15) ---
export const computeYieldTrend = (cropHistory) => {
  return cropHistory
    .filter((h) => h.yieldAmount && h.sownDate)
    .sort((a, b) => new Date(a.sownDate) - new Date(b.sownDate))
    .map((h) => ({
      date: h.sownDate,
      cropName: h.cropName,
      yieldAmount: h.yieldAmount,
      season: h.season,
    }));
};

// --- Season-wise distribution, for pie/bar charts (Day 15) ---
export const computeSeasonDistribution = (cropHistory) => {
  const counts = {};
  cropHistory.forEach((h) => {
    counts[h.season] = (counts[h.season] || 0) + 1;
  });
  return Object.entries(counts).map(([season, count]) => ({ season, count }));
};

// --- Recommendation score trend over time, for line chart (Day 15) ---
export const computeScoreTrend = (recommendations) => {
  return recommendations
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .map((r) => ({
      date: r.createdAt,
      cropName: r.recommendedCrop,
      score: r.rankings?.[0]?.score || 0,
    }));
};

// --- Issue frequency across crop history, for identifying recurring problems (Day 15) ---
export const computeIssueFrequency = (cropHistory) => {
  const counts = {};
  cropHistory.forEach((h) => {
    (h.issuesFaced || []).forEach((issue) => {
      counts[issue] = (counts[issue] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([issue, count]) => ({ issue, count }));
};