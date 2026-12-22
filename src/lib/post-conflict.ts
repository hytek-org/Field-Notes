export function hasPostSaveConflict(
  expectedUpdatedAt: string | null,
  currentUpdatedAt: string,
): boolean {
  return Boolean(expectedUpdatedAt && expectedUpdatedAt !== currentUpdatedAt);
}
