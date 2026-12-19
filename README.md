# harshinsecurity.in

Harsh Kumar's portfolio and blog. Astro static site, hosted on Vercel. Every push to `main` goes live in about a minute.

## Writing a blog post

### The easy way: the editor at /admin

1. Open **https://harshinsecurity.in/admin**.
2. The first time, press **Sign In Using Access Token** (the only button there) and paste a GitHub token
   (create one at github.com → Settings → Developer settings → Fine-grained tokens:
   repository `harshinsecurity/harshinsecurity.in` only, permission **Contents: Read and write**).
   The editor remembers it in this browser.
3. Click **New Post**. Fill in the title and short description, then write.
   Paste or drag images straight into the post.
4. Leave **Draft** on while you work and press **Save** as often as you like. Drafts never show on the site.
5. To publish, switch **Draft** off and press **Save**. The post is live about a minute later.

To edit or unpublish an existing post, open it from the list, change it (or switch Draft back on) and Save.

### The other way: GitHub or your editor

1. Copy `src/content/blog/_TEMPLATE.md` to a new file, for example `src/content/blog/idor-in-graphql.md`.
   The file name becomes the address: `harshinsecurity.in/blog/idor-in-graphql`.
2. Fill in the lines at the top, write below them, and set `draft: false` when it's ready.
3. Commit to `main`. That's it.

Images go in `public/images/blog/` and are linked as `/images/blog/name.png`.

### What each field does

| Field | Needed? | What it's for |
|---|---|---|
| `title` | yes | Headline on the post and in link previews |
| `description` | yes | One or two sentences for the blog list, Google and link previews |
| `pubDate` | yes | Publish date, `YYYY-MM-DD` |
| `updatedDate` | no | Set it when you meaningfully change a published post. Shows "Updated" under the title and tells Google |
| `draft` | no | `true` hides the post from the site |
| `category` | no | Defaults to Security. Physics and Security posts also appear in "Outside the bug hunt" on the home page |
| `tags` | no | Powers the tag pages and "related posts" |
| `coverImage`, `coverAlt` | no | Cover at the top of the post and the share image. Without one, the site card is used |
| `series` | no | `name`, `part`, `total` for multi-part posts. Adds the series navigation |

Moving a post that was live at an old address? Add a redirect to `vercel.json` (and `netlify.toml`, `astro.config.mjs`).

## Running it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

Design notes for contributors live in `CLAUDE.md`.
