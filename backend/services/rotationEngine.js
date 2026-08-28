// Generates a multi-season rotation sequence using crop knowledge + rotation compatibility rules
export const buildRotationSequence = (topCrop, allCrops, cropHistory, seasons = 3) => {
  const sequence = [{ cropName: topCrop.cropName, season: topCrop.growingSeasons[0], reason: "Recommended crop for current season" }];

  let lastCrop = topCrop;
  const usedRecently = [topCrop.cropName];

  for (let i = 1; i < seasons; i++) {
    // Find candidates that are compatible with the last crop and not used in the last 2 rotations
    const candidates = allCrops.filter(
      (c) =>
        !usedRecently.includes(c.cropName) &&
        (lastCrop.rotationCompatibleWith?.includes(c.cropName) ||
          c.category !== lastCrop.category) // prefer category diversity if no explicit compatibility
    );

    const next = candidates[0] || allCrops.find((c) => !usedRecently.includes(c.cropName)) || allCrops[0];

    sequence.push({
      cropName: next.cropName,
      season: next.growingSeasons[0],
      reason: lastCrop.rotationCompatibleWith?.includes(next.cropName)
        ? `Good rotation partner after ${lastCrop.cropName} — replenishes soil nutrients`
        : `Different crop category (${next.category}) to break pest/disease cycles from ${lastCrop.cropName}`,
    });

    usedRecently.push(next.cropName);
    if (usedRecently.length > 2) usedRecently.shift();
    lastCrop = next;
  }

  return sequence;
};