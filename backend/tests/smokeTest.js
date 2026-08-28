// Basic smoke test to validate the full flow end-to-end before demo/deployment.
// Run with: node tests/smokeTest.js  (server must be running)

const BASE_URL = process.env.TEST_BASE_URL || "http://localhost:5000/api";

const log = (label, ok) => console.log(`${ok ? "✅" : "❌"} ${label}`);

const run = async () => {
  let token, farmId, recId;

  // 1. Register
  const registerRes = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Farmer",
      email: `test${Date.now()}@agri.com`,
      password: "test1234",
    }),
  });
  const registerData = await registerRes.json();
  token = registerData.token;
  log("Register", registerRes.ok && !!token);

  const authHeaders = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  // 2. Create farm
  const farmRes = await fetch(`${BASE_URL}/farms`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({
      farmName: "Test Farm",
      farmSize: 2.5,
      waterAvailability: "Medium",
      previousCrop: "Rice",
      location: { village: "Test Village", district: "Cuttack", state: "Odisha", lat: 20.46, lng: 85.88 },
    }),
  });
  const farm = await farmRes.json();
  farmId = farm._id;
  log("Create Farm", farmRes.ok && !!farmId);

  // 3. Add soil record
  const soilRes = await fetch(`${BASE_URL}/soil/${farmId}`, {
    method: "POST",
    headers: authHeaders,
    body: JSON.stringify({ soilType: "Loamy", pH: 6.4 }),
  });
  log("Add Soil Record", soilRes.ok);

  // 4. Seed crop database (idempotent check)
  const seedRes = await fetch(`${BASE_URL}/crops/seed`, { method: "POST", headers: authHeaders });
  log("Seed Crop DB (or already seeded)", seedRes.status === 201 || seedRes.status === 400);

  // 5. Generate recommendation
  const recRes = await fetch(`${BASE_URL}/recommendations/generate/${farmId}`, {
    method: "POST",
    headers: authHeaders,
  });
  const rec = await recRes.json();
  recId = rec._id;
  log("Generate Recommendation", recRes.ok && !!rec.recommendedCrop);
  console.log(`   → Recommended: ${rec.recommendedCrop}, Top score: ${rec.rankings?.[0]?.score}`);

  // 6. Weather fetch
  const weatherRes = await fetch(`${BASE_URL}/weather/${farmId}`, { headers: authHeaders });
  log("Fetch Weather", weatherRes.ok);

  // 7. Analytics
  const analyticsRes = await fetch(`${BASE_URL}/analytics/overview`, { headers: authHeaders });
  log("Fetch Analytics", analyticsRes.ok);

  console.log("\nSmoke test complete.");
};

run().catch((err) => {
  console.error("Smoke test failed:", err.message);
  process.exit(1);
});