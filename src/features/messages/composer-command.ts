import type {
  ComposerCommand,
  ContributionReader,
} from "../conversation/contracts";
import { treatmentTags } from "../relay/message-treatment";

/** The readable body and optional signed display treatment of a composed message. */
export type ComposedMessage = Readonly<{ text: string; treatment?: string }>;

/** Expand once, in contribution-key order; never reinterpret non-leading prose. */
export function expandComposerCommand(
  commands: ContributionReader<ComposerCommand> | undefined,
  text: string,
  author: Readonly<{ pubkey: string; name: string }>,
): ComposedMessage {
  const command = /^\/([a-z][a-z0-9-]*)(?: |$)/.exec(text)?.[1];
  if (!command) return { text };
  const entry = [...(commands?.snapshot() ?? [])]
    .sort((a, b) => a.key.localeCompare(b.key))
    .find((entry) => entry.command === command);
  if (!entry) return { text };
  const result = entry.expand(
    Object.freeze({ text, author: Object.freeze({ ...author }) }),
  );
  if (result === undefined) return { text };
  if (
    !result ||
    typeof result.text !== "string" ||
    !result.text.trim() ||
    (result.treatment !== undefined && typeof result.treatment !== "string")
  )
    throw new Error(
      "The slash command returned an invalid message. Your draft has been kept.",
    );
  treatmentTags(result.treatment);
  return {
    text: result.text,
    ...(result.treatment === undefined ? {} : { treatment: result.treatment }),
  };
}
