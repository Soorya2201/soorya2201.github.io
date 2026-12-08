/*
  Blog post list. This is the only file you edit to add, remove or reorder posts.
  Newest first. Each post also needs its own page in posts/ (copy posts/_template.html).

    slug      file name in posts/ without .html
    title     headline
    dek       one-sentence summary shown under the headline
    category  "research", "experience" or "thoughts"
    date      "YYYY-MM-DD"
    minutes   read time
    cover     optional image path, e.g. "assets/blog/my-post.jpg" (a typeset cover is drawn when left out)
    featured  optional, true for the lead story at the top of the blog page
*/
window.POSTS = [
  {
    slug: 'placeholder-research-1',
    title: 'Placeholder research headline that runs about this long',
    dek: 'A one-sentence summary of the research post goes here, written to make someone want to read on.',
    category: 'research',
    date: '2026-12-08',
    minutes: 8,
    featured: true
  },
  {
    slug: 'placeholder-experience-1',
    title: 'Placeholder experience headline',
    dek: 'A short summary of what happened, what you built and what you learned.',
    category: 'experience',
    date: '2026-12-06',
    minutes: 6
  },
  {
    slug: 'placeholder-thoughts-1',
    title: 'Placeholder thoughts headline',
    dek: 'One line on the idea this essay argues for.',
    category: 'thoughts',
    date: '2026-12-04',
    minutes: 4
  },
  {
    slug: 'placeholder-research-2',
    title: 'Second placeholder research headline',
    dek: 'A summary of the problem, the method and the number that moved.',
    category: 'research',
    date: '2026-12-02',
    minutes: 10
  },
  {
    slug: 'placeholder-experience-2',
    title: 'Second placeholder experience headline',
    dek: 'A summary of a role, a team or a project and what it taught you.',
    category: 'experience',
    date: '2026-11-30',
    minutes: 5
  },
  {
    slug: 'placeholder-thoughts-2',
    title: 'Second placeholder thoughts headline',
    dek: 'A shorter note on something you keep coming back to.',
    category: 'thoughts',
    date: '2026-11-28',
    minutes: 3
  }
];

window.POST_CATEGORIES = {
  research: 'Research',
  experience: 'Experience',
  thoughts: 'Thoughts'
};
