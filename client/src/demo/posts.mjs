export const samplePosts = [
  { id: "release-checklist", title: "A small checklist before you ship", category: "Development", author: "Demo Editor", time: "3 min read",
    summary: "Three checks that catch more problems than another hour of polish.",
    paragraphs: ["Start with the task, not the screen. Ask someone to follow the same steps a first-time visitor would take, without narrating the route for them.", "Give failures an honest message. If a service is offline, the interface should say what happened and what the visitor can try next.", "Finally, write down what you actually tested. A short note about what remains unverified is more useful than a passing badge that isn't connected to anything."] },
  { id: "quiet-corners", title: "Designing quieter corners of the web", category: "Design", author: "Demo Editor", time: "2 min read",
    summary: "What happens when the next click stops competing with the thing someone came to read?",
    paragraphs: ["A quieter interface doesn't have to be plain. A strong headline, generous spacing, and a single visual accent can make a page more distinctive than a dozen competing treatments.", "Start by removing the thing with the weakest reason to be there. Then watch what a reader notices next."] },
  { id: "first-draft", title: "The first draft can be small", category: "Writing", author: "Demo Editor", time: "2 min read",
    summary: "One useful question, one helpful example, one draft worth revising.",
    paragraphs: ["If the page is empty, pick one question you know how to answer. Write the answer as if you were helping one curious person, not addressing an audience.", "Before publishing, swap one abstract sentence for a specific example. Your reader will remember the example."] },
];

export const categories = ["Development", "Design", "Writing"];

export function filterPosts(posts, query, category) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter((post) => {
    if (category && post.category !== category) return false;
    const searchable = [post.title, post.summary, post.category, post.author, ...post.paragraphs].join(" ").toLowerCase();
    return words.every((word) => searchable.includes(word));
  });
}

export function makeDraft(fields) {
  const title = fields.title.trim();
  const body = fields.body.trim();
  if (!title || !body) return { error: "Add a title and some text before previewing." };
  if (!categories.includes(fields.category)) return { error: "Choose one of the available categories." };
  if (title.length > 80 || body.length > 2400) return { error: "Keep the title under 81 characters and the text under 2,401." };
  return { draft: { id: "draft", title, category: fields.category, author: "You (demo draft)", time: "Draft preview",
    paragraphs: body.split(/\n\s*\n/), summary: body.slice(0, 140) } };
}
