// Optional example plugin. Install this folder; it is not bundled or enabled by the host.
export const inject = ["conversation", "react"];
export function apply(ctx) {
  const conversation = ctx.conversation;
  if (!conversation.registerCommand)
    throw new Error("Update Buzz to use narrated actions.");
  conversation.registerCommand({
    id: "me",
    command: "me",
    expand({ text, author }) {
      if (!text.startsWith("/me ") || !text.slice(4).trim()) return;
      const name = author.name
        .replace(/[\r\n]+/g, " ")
        .replace(/[!-/:-@[-`{-~]/g, "\\$&");
      return { text: `${name} ${text.slice(4).trim()}`, treatment: "action" };
    },
  });
  conversation.registerMessage({
    id: "action",
    title: "Narrated action",
    presentation: "compact",
    matches: (row) =>
      row.treatment === "action" &&
      !!row.content.trim() &&
      !row.membership &&
      !row.huddle &&
      !row.diff &&
      !row.forward &&
      !row.workflowOwnerId &&
      row.audience !== "agents" &&
      !row.relayedFrom?.verified,
    component: ({ children }) =>
      ctx.react.createElement(
        "div",
        { style: { fontStyle: "italic" } },
        children,
      ),
  });
}
