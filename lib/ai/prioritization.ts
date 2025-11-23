import { DonationNeed } from "@/lib/data/needs";

export interface PrioritizedNeed extends DonationNeed {
  priorityScore: number;
  priorityReason: string;
  aiInsights: {
    urgencyFactors: string[];
    impactFactors: string[];
    recommendation: string;
  };
}

export function mockGetDailyPriority(needs: DonationNeed[]): PrioritizedNeed[] {
  // Clone needs array
  const scoredNeeds: PrioritizedNeed[] = needs.map(need => {
    let score = 0;
    const urgencyFactors: string[] = [];
    const impactFactors: string[] = [];

    // Urgency scoring
    if (need.urgency === "high") {
      score += 40;
      urgencyFactors.push("Critical timeline");
    } else if (need.urgency === "medium") {
      score += 20;
    } else {
      score += 5;
    }

    // Deadline proximity
    if (need.fulfillmentDeadline) {
      const deadline = new Date(need.fulfillmentDeadline);
      const now = new Date();
      const daysUntil = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

      if (daysUntil <= 7) {
        score += 30;
        urgencyFactors.push(`Only ${daysUntil} days until deadline`);
      } else if (daysUntil <= 14) {
        score += 15;
        urgencyFactors.push("Deadline within 2 weeks");
      }
    }

    // Category impact scoring
    if (need.category === "food" || need.category === "medical") {
      score += 25;
      impactFactors.push("Essential health/nutrition need");
    } else if (need.category === "hygiene" || need.category === "shelter") {
      score += 20;
      impactFactors.push("Critical for safety and dignity");
    }

    // Quantity/scale impact
    if (need.quantity >= 200) {
      score += 15;
      impactFactors.push(`Serves ${need.quantity}+ people`);
    } else if (need.quantity >= 100) {
      score += 10;
      impactFactors.push(`Serves ${need.quantity}+ people`);
    }

    // Tags-based scoring
    if (need.tags.includes("urgent")) {
      score += 10;
      urgencyFactors.push("Flagged as urgent by organization");
    }
    if (need.tags.includes("daily-use") || need.tags.includes("daily-program")) {
      score += 8;
      impactFactors.push("Supports daily operations");
    }
    if (need.tags.includes("essential") || need.tags.includes("health")) {
      score += 8;
      impactFactors.push("Essential for health and wellbeing");
    }

    // Cost-effectiveness
    const costEstimate = need.estimatedCost?.toLowerCase() || "";
    if (costEstimate.includes("$") && !costEstimate.includes("500")) {
      if (costEstimate.match(/\d+/)?.[0] && parseInt(costEstimate.match(/\d+/)![0]) < 200) {
        score += 10;
        impactFactors.push("High impact for low cost");
      }
    }

    // Generate recommendation
    let recommendation = "";
    if (score >= 80) {
      recommendation = "IMMEDIATE ACTION NEEDED: This request addresses a critical, time-sensitive need with broad community impact.";
    } else if (score >= 60) {
      recommendation = "HIGH PRIORITY: Fulfilling this need will significantly help the community and should be addressed soon.";
    } else if (score >= 40) {
      recommendation = "MODERATE PRIORITY: Important need that will benefit the community when resources are available.";
    } else {
      recommendation = "STANDARD PRIORITY: Valuable contribution that supports ongoing community services.";
    }

    // Add some randomness to simulate real AI variability (±5 points)
    score += Math.floor(Math.random() * 10) - 5;
    score = Math.max(0, Math.min(100, score)); // Clamp between 0-100

    return {
      ...need,
      priorityScore: score,
      priorityReason: generatePriorityReason(need, score),
      aiInsights: {
        urgencyFactors: urgencyFactors.length > 0 ? urgencyFactors : ["Standard timeline"],
        impactFactors: impactFactors.length > 0 ? impactFactors : ["Supports community services"],
        recommendation
      }
    };
  });

  // Sort by priority score (highest first)
  scoredNeeds.sort((a, b) => b.priorityScore - a.priorityScore);

  // Return top 5
  return scoredNeeds.slice(0, 5);
}

function generatePriorityReason(need: DonationNeed, score: number): string {
  const reasons: string[] = [];

  if (need.urgency === "high") {
    reasons.push("critical urgency");
  }

  if (need.fulfillmentDeadline) {
    const deadline = new Date(need.fulfillmentDeadline);
    const now = new Date();
    const daysUntil = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (daysUntil <= 7) {
      reasons.push(`deadline in ${daysUntil} days`);
    }
  }

  if (need.category === "food" || need.category === "medical") {
    reasons.push("essential health need");
  }

  if (need.quantity >= 100) {
    reasons.push(`serves ${need.quantity}+ people`);
  }

  if (score >= 80) {
    return `URGENT: ${reasons.join(", ")}`;
  } else if (score >= 60) {
    return `High priority due to ${reasons.length > 0 ? reasons.join(", ") : "community impact"}`;
  } else {
    return `Important for ${need.orgName} operations`;
  }
}

export function getDailyPriorityInsight(prioritizedNeeds: PrioritizedNeed[]): string {
  if (prioritizedNeeds.length === 0) {
    return "No urgent needs identified today.";
  }

  const topNeed = prioritizedNeeds[0];
  const urgentCount = prioritizedNeeds.filter(n => n.priorityScore >= 80).length;
  const highCount = prioritizedNeeds.filter(n => n.priorityScore >= 60 && n.priorityScore < 80).length;

  let insight = "Today's AI Analysis: ";

  if (urgentCount > 0) {
    insight += `${urgentCount} URGENT ${urgentCount === 1 ? 'need requires' : 'needs require'} immediate attention. `;
  }
  if (highCount > 0) {
    insight += `${highCount} high-priority ${highCount === 1 ? 'item' : 'items'} identified. `;
  }

  insight += `Top priority: ${topNeed.item} for ${topNeed.orgName} - ${topNeed.priorityReason}.`;

  return insight;
}
