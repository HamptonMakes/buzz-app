/** Advisory presentation, signed with ordinary readable message content. */
export const TREATMENT_TAG = "treatment";
const valid = /^[a-z][a-z0-9._:-]{0,63}$/;

/** A bounded identifier, never routing or authorization metadata. */
export function treatmentTags(treatment: string | undefined): string[][] {
  if (treatment === undefined) return [];
  if (typeof treatment !== "string" || !valid.test(treatment))
    throw new Error("Invalid message treatment.");
  return [[TREATMENT_TAG, treatment]];
}

/** Ambiguous or malformed claims have no presentation effect. */
export function messageTreatment(
  tags: readonly (readonly string[])[],
): string | undefined {
  const found = tags.filter(([name]) => name === TREATMENT_TAG);
  const tag = found[0];
  return found.length === 1 && tag?.length === 2 && valid.test(tag[1] ?? "")
    ? tag[1]
    : undefined;
}
