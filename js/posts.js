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
    coverAlt  optional description of the cover image, for screen readers
    featured  optional, true for the lead story at the top of the blog page
*/
window.POSTS = [
  {
    "slug": "npu-systolic-arrays-hackathon",
    "title": "Gone in 1.71 Milliseconds",
    "dek": "We had two days, one Snapdragon NPU and a hypothesis about systolic arrays. It won us second place at the AI Infra Summit Hackathon.",
    "category": "experience",
    "date": "2026-12-11",
    "minutes": 7
  },
  {
    "slug": "int4-kernels-llm-decoding",
    "cover": "assets/blog/shrunk-weights-cover.jpg",
    "coverAlt": "Hand-drawn illustration: a big 16-bit weight matrix is zapped by an INT4 quantizer machine into a small 4-bit matrix, next to a chalkboard reading W times X equals Y",
    "title": "Honey, I Shrunk the Weights",
    "dek": "I set out to beat Marlin, the 4-bit kernel inside vLLM. My CUDA kernel tied it on one layer. Here’s how, and what stands between me and the rest.",
    "category": "research",
    "date": "2026-12-08",
    "minutes": 8,
    "featured": true
  },
  {
    "slug": "ml-research-hpc-distributed-training",
    "cover": "assets/blog/pmnet-cover.jpg",
    "coverAlt": "PMNet architecture: a city map with a transmitter goes through an encoder, a latent bottleneck and a decoder with skip connections, and comes out as a predicted signal pathloss map. Tagline: From a city map to a signal map, in seconds.",
    "title": "Building PMNet: what training a model on a GPU cluster looks like",
    "dek": "Inside a Verizon-sponsored research project at USC, and a plain-English guide to how distributed training works.",
    "category": "research",
    "date": "2026-12-03",
    "minutes": 10
  },
  {
    "slug": "building-immuny",
    "title": "Co-founding Immuny",
    "dek": "We built an allergy tracker for families. The best decision we made was deciding where not to use the model.",
    "category": "experience",
    "date": "2026-11-30",
    "minutes": 7
  },
  {
    "slug": "ml-engineering-in-production",
    "title": "From 42% to 93%: lessons from shipping ML systems that real users depend on",
    "dek": "A face-recognition pipeline, a lead-scoring model and a 13-agent LLM system. Different problems, same lessons.",
    "category": "experience",
    "date": "2026-11-25",
    "minutes": 8
  },
  {
    "slug": "debugging-101",
    "cover": "assets/blog/debugging-cover.jpg",
    "coverAlt": "A lone person standing on a long, empty escalator under a glass canopy, seen from above",
    "title": "Debugging 101",
    "dek": "Software engineering has shifted from writing code to reading, checking and fixing it. Here’s how I debug, and the tools I reach for going into 2027.",
    "category": "thoughts",
    "date": "2026-11-20",
    "minutes": 8
  }
];

window.POST_CATEGORIES = {
  research: 'Research',
  experience: 'Experience',
  thoughts: 'Thoughts'
};
