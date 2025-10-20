export function extractJSON(text: string): any {
  // Try to find JSON in the response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch (e) {
      console.error("Failed to parse JSON:", e);
      return { raw: text };
    }
  }
  return { raw: text };
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCode(code: string): string {
  // Basic code formatting
  return code.trim();
}

export function getSeverityColor(severity: string): string {
  const colors: Record<string, string> = {
    Critical: "text-red-600 bg-red-50 border-red-200",
    High: "text-orange-600 bg-orange-50 border-orange-200",
    Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
    Low: "text-blue-600 bg-blue-50 border-blue-200",
    Info: "text-gray-600 bg-gray-50 border-gray-200",
  };
  return colors[severity] || colors.Info;
}
