export interface HairScoreResult {
  score: number;
  severity: "Mild" | "Moderate" | "High Risk" | "Severe";
  recommendation: string;
}

export function calculateHairScore(data: {
  hairCondition?: string;
  severity?: string;
  stressLevel?: string;
  sleepHours?: string;
  medicalHistory?: string;
}): HairScoreResult {
  let score = 100;

  switch (data.severity) {
    case "mild":
      score -= 5;
      break;
    case "moderate":
      score -= 10;
      break;
    case "severe":
      score -= 20;
      break;
    case "advanced":
      score -= 30;
      break;
  }

  if (data.hairCondition === "dandruff") {
    score -= 3;
  }

  switch (data.stressLevel) {
    case "moderate":
      score -= 4;
      break;
    case "high":
      score -= 8;
      break;
    case "very-high":
      score -= 12;
      break;
  }

  switch (data.sleepHours) {
    case "less-than-5":
      score -= 10;
      break;
    case "5-6":
      score -= 5;
      break;
  }

  const history = (data.medicalHistory || "").toLowerCase();
  if (
    history.includes("family") ||
    history.includes("hereditary") ||
    history.includes("genetic") ||
    history.includes("father") ||
    history.includes("mother") ||
    history.includes("parent")
  ) {
    score -= 10;
  }

  score = Math.max(0, Math.min(100, score));

  let severityLabel: HairScoreResult["severity"];
  let recommendation: string;

  if (score >= 80) {
    severityLabel = "Mild";
    recommendation =
      "Your hair health looks promising. A preventive care routine with proper nutrition and stress management can help maintain your hair. Our specialists can create a personalized maintenance plan during your home visit.";
  } else if (score >= 60) {
    severityLabel = "Moderate";
    recommendation =
      "Your hair health needs attention. Early intervention can make a significant difference. Our doctors will assess your scalp in detail during the home visit and recommend targeted treatments to reverse thinning before it progresses.";
  } else if (score >= 40) {
    severityLabel = "High Risk";
    recommendation =
      "Your hair health requires prompt professional attention. The sooner treatment begins, the better the outcomes. Our medical team will conduct a thorough scalp analysis and design an aggressive yet safe treatment protocol tailored to your condition.";
  } else {
    severityLabel = "Severe";
    recommendation =
      "Your hair health indicates a need for immediate specialist intervention. Advanced treatments including PRP therapy and medical-grade solutions may be recommended. Book your free home visit now so our doctors can start your recovery journey right away.";
  }

  return { score, severity: severityLabel, recommendation };
}

export function getSeverityColor(severity: HairScoreResult["severity"]): string {
  switch (severity) {
    case "Mild":
      return "text-green-600 dark:text-green-400";
    case "Moderate":
      return "text-yellow-600 dark:text-yellow-400";
    case "High Risk":
      return "text-orange-600 dark:text-orange-400";
    case "Severe":
      return "text-red-600 dark:text-red-400";
  }
}

export function getSeverityBgColor(severity: HairScoreResult["severity"]): string {
  switch (severity) {
    case "Mild":
      return "text-green-500";
    case "Moderate":
      return "text-yellow-500";
    case "High Risk":
      return "text-orange-500";
    case "Severe":
      return "text-red-500";
  }
}
