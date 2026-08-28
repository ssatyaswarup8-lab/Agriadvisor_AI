import Farm from "../models/Farm.js";
import SoilRecord from "../models/SoilRecord.js";
import Recommendation from "../models/Recommendation.js";
import { generateRecommendationPDF } from "../services/pdfReportService.js";
import { sendRecommendationEmail } from "../services/emailService.js";

// @desc Download recommendation as PDF
// @route GET /api/reports/recommendation/:id/pdf
export const downloadRecommendationPDF = async (req, res) => {
  try {
    const recommendation = await Recommendation.findOne({ _id: req.params.id, user: req.user._id });
    if (!recommendation) return res.status(404).json({ message: "Recommendation not found" });

    const farm = await Farm.findById(recommendation.farm);
    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });

    const pdfBuffer = await generateRecommendationPDF({ farm, soilRecord, recommendation });

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="recommendation-${farm.farmName.replace(/\s+/g, "-")}.pdf"`,
    });
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Email the recommendation PDF to the farmer
// @route POST /api/reports/recommendation/:id/email
export const emailRecommendationPDF = async (req, res) => {
  try {
    const recommendation = await Recommendation.findOne({ _id: req.params.id, user: req.user._id });
    if (!recommendation) return res.status(404).json({ message: "Recommendation not found" });

    const farm = await Farm.findById(recommendation.farm);
    const soilRecord = await SoilRecord.findOne({ farm: farm._id }).sort({ createdAt: -1 });

    const pdfBuffer = await generateRecommendationPDF({ farm, soilRecord, recommendation });

    await sendRecommendationEmail({
      to: req.user.email,
      farmerName: req.user.name,
      farmName: farm.farmName,
      recommendedCrop: recommendation.recommendedCrop,
      pdfBuffer,
    });

    res.json({ message: "Report emailed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};