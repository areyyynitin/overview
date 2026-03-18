export function parseGitHubUrl(
  input: string
): { owner: string; repo: string } | null {
  const trimmed = input.trim();

  // Full URL: https://github.com/owner/repo or github.com/owner/repo
  const fullMatch = trimmed.match(/github\.com\/([^/\s]+)\/([^/\s?#]+)/);
  if (fullMatch) {
    return { owner: fullMatch[1], repo: fullMatch[2] };
  }

  // Shorthand: owner/repo
  const shortMatch = trimmed.match(/^([^/\s]+)\/([^/\s]+)$/);
  if (shortMatch) {
    return { owner: shortMatch[1], repo: shortMatch[2] };
  }

  return null;
}