export interface AutotagResult {
  category: "food" | "clothing" | "hygiene" | "medical" | "shelter" | "misc";
  urgency: "high" | "medium" | "low";
  estimatedCost: string;
  tags: string[];
  suggestedDescription: string;
  confidence: number;
}

export function mockAutotagNeed(item: string, description: string): AutotagResult {
  const itemLower = item.toLowerCase();
  const descLower = description.toLowerCase();
  const combined = `${itemLower} ${descLower}`;

  let category: AutotagResult["category"] = "misc";
  let urgency: AutotagResult["urgency"] = "medium";
  let tags: string[] = [];
  let estimatedCost = "$50-100";
  let confidence = 0.85;

  // Category detection
  if (
    combined.match(/food|meal|canned|vegetable|fruit|protein|breakfast|lunch|dinner|pantry|grocery|rice|pasta|bread|cereal|snack|nutrition/i)
  ) {
    category = "food";
    tags.push("nutrition");
  } else if (
    combined.match(/cloth|shirt|pant|sock|shoe|jacket|underwear|coat|sweater|dress|uniform/i)
  ) {
    category = "clothing";
    tags.push("dignity");
  } else if (
    combined.match(/hygiene|soap|shampoo|toothbrush|toothpaste|deodorant|shower|towel|toilet|feminine|razor|shave|clean|wash|laundry/i)
  ) {
    category = "hygiene";
    tags.push("health");
  } else if (
    combined.match(/medical|medicine|first aid|bandage|pills|prescription|health|doctor|nurse|clinic|pain|vitamin|antibiotic/i)
  ) {
    category = "medical";
    tags.push("healthcare");
    urgency = "high";
  } else if (
    combined.match(/shelter|bed|blanket|pillow|sleeping bag|tent|mat|housing/i)
  ) {
    category = "shelter";
    tags.push("safety");
  }

  // Urgency detection
  if (
    combined.match(/urgent|critical|emergency|immediate|asap|running out|depleted|empty|deadline/i)
  ) {
    urgency = "high";
    tags.push("urgent");
  } else if (
    combined.match(/soon|need|important|priority/i)
  ) {
    urgency = "medium";
  } else if (
    combined.match(/when possible|eventually|would like|could use|nice to have/i)
  ) {
    urgency = "low";
  }

  // Additional tags based on keywords
  if (combined.match(/daily|everyday|ongoing|regular/i)) {
    tags.push("daily-use");
  }
  if (combined.match(/winter|cold|warm|heat/i)) {
    tags.push("seasonal");
  }
  if (combined.match(/child|kid|family|infant|baby/i)) {
    tags.push("family-focused");
  }
  if (combined.match(/women|feminine|female/i)) {
    tags.push("womens-health");
  }
  if (combined.match(/men|male|masculine/i)) {
    tags.push("mens-items");
  }
  if (combined.match(/new|unused|sealed/i)) {
    tags.push("new-items-only");
  }
  if (combined.match(/dignity|respect|privacy/i)) {
    tags.push("dignity");
  }
  if (combined.match(/essential|necessary|critical|vital/i)) {
    tags.push("essential");
  }

  // Estimate cost based on category and description
  const quantityMatch = combined.match(/(\d+)/);
  const quantity = quantityMatch ? parseInt(quantityMatch[1]) : 50;

  switch (category) {
    case "food":
      if (quantity >= 200) {
        estimatedCost = "$200-400";
      } else if (quantity >= 100) {
        estimatedCost = "$100-250";
      } else {
        estimatedCost = "$50-150";
      }
      break;
    case "clothing":
      if (combined.match(/shoe|jacket|coat/i)) {
        estimatedCost = "$300-600";
      } else if (quantity >= 100) {
        estimatedCost = "$150-350";
      } else {
        estimatedCost = "$75-200";
      }
      break;
    case "hygiene":
      if (quantity >= 200) {
        estimatedCost = "$200-400";
      } else if (quantity >= 100) {
        estimatedCost = "$100-250";
      } else {
        estimatedCost = "$50-150";
      }
      break;
    case "medical":
      if (combined.match(/prescription|medication|medicine/i)) {
        estimatedCost = "$100-300";
      } else {
        estimatedCost = "$75-200";
      }
      break;
    case "shelter":
      if (combined.match(/bed|cot/i)) {
        estimatedCost = "$500-1000";
      } else if (quantity >= 50) {
        estimatedCost = "$200-500";
      } else {
        estimatedCost = "$100-300";
      }
      break;
    case "misc":
      estimatedCost = "$50-150";
      break;
  }

  // Generate suggested description enhancement
  let suggestedDescription = description;
  if (description.length < 50) {
    const enhancements: { [key: string]: string } = {
      food: " Essential nutrition support for daily meal programs serving community members experiencing food insecurity.",
      clothing: " Helps individuals maintain dignity and professional appearance for job interviews and daily activities.",
      hygiene: " Critical for health, cleanliness, and self-esteem. Supports shower and hygiene programs.",
      medical: " Provides necessary health support for those without insurance or access to affordable healthcare.",
      shelter: " Ensures safety, warmth, and comfort for individuals experiencing homelessness.",
      misc: " Supports essential services and daily operations for community programs."
    };
    suggestedDescription = description + enhancements[category];
  }

  // Adjust confidence based on clarity
  if (description.length < 20) {
    confidence -= 0.15;
  }
  if (!quantityMatch) {
    confidence -= 0.10;
  }
  if (tags.length < 2) {
    confidence -= 0.05;
  }

  confidence = Math.max(0.5, Math.min(0.99, confidence));

  return {
    category,
    urgency,
    estimatedCost,
    tags: [...new Set(tags)], // Remove duplicates
    suggestedDescription,
    confidence: Math.round(confidence * 100) / 100
  };
}

export function getAutotagInsight(result: AutotagResult): string {
  const insights: string[] = [];

  insights.push(`Categorized as ${result.category.toUpperCase()}`);
  insights.push(`${result.urgency.toUpperCase()} priority`);
  insights.push(`Est. cost: ${result.estimatedCost}`);

  if (result.tags.includes("urgent")) {
    insights.push("⚠️ URGENT item");
  }
  if (result.tags.includes("daily-use")) {
    insights.push("📅 Daily program support");
  }
  if (result.tags.includes("essential")) {
    insights.push("⭐ Essential need");
  }

  return `AI Analysis (${Math.round(result.confidence * 100)}% confidence): ${insights.join(" • ")}`;
}
