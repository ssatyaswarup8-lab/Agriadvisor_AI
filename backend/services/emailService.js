import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// --- Send the recommendation PDF report to the farmer ---
export const sendRecommendationEmail = async ({ to, farmerName, farmName, recommendedCrop, pdfBuffer }) => {
  await transporter.sendMail({
    from: `"AgriAdvisor AI" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Your Crop Recommendation for ${farmName}`,
    text: `Hi ${farmerName},\n\nYour latest recommendation for ${farmName} is ${recommendedCrop}. See the attached PDF for full details, risks, and rotation plan.\n\n— AgriAdvisor AI`,
    attachments: pdfBuffer
      ? [{ filename: "recommendation-report.pdf", content: pdfBuffer }]
      : [],
  });
};

// --- Send a weather/risk alert notification to the farmer ---
export const sendAlertEmail = async ({ to, farmerName, farmName, alerts }) => {
  const alertText = alerts.map((a) => `- [${a.severity}] ${a.type}: ${a.message}`).join("\n");
  await transporter.sendMail({
    from: `"AgriAdvisor AI" <${process.env.EMAIL_USER}>`,
    to,
    subject: `⚠️ Weather/Risk Alerts for ${farmName}`,
    text: `Hi ${farmerName},\n\nNew alerts detected for ${farmName}:\n\n${alertText}\n\n— AgriAdvisor AI`,
  });
};