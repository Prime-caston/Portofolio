# Build and Deploy Your First Next.js Page

In this exercise you will turn your empty GitHub repo into a Next.js app (React + Tailwind CSS), put your name in the middle of the page, and deploy it live on Vercel.

**What you'll end up with:** a live link like `https://your-repo-name.vercel.app` that shows your name, centered on a blank page.

**Time:** about 20 to 30 minutes.

---

## Before you start

You need:

- Your cloned repo open in VS Code (it should only have `README.md` and `.gitignore` in it)
- Node.js installed (version 20.9 or newer; the **LTS** version from nodejs.org is perfect)
- Git installed (Git Bash comes with it)
- Your Vercel account already connected to GitHub (you've done this before)

> **Just finished installing Node.js?** Close VS Code completely and open it again. The terminal only picks up Node after a restart.

---

## Step 1: Open Git Bash inside VS Code

1. In VS Code, open the terminal: **Terminal > New Terminal** (or press `` Ctrl + ` ``).
2. Look at the top right of the terminal panel. Click the small **down arrow next to the `+`** and choose **Git Bash**.
3. Make it the default so you don't have to do this every time: click that same down arrow, choose **Select Default Profile**, then pick **Git Bash**.

**Check:** the terminal prompt should look something like this, with your repo name at the end:

```
user@PC MINGW64 ~/Documents/your-repo-name (main)
```

The `(main)` at the end is your Git branch. If you see it, you're inside your repo.

---

## Step 2: Check your tools

Run these one at a time:

```bash
node -v
npm -v
git --version
```

**Check:** each one prints a version number. `node -v` should show `v20.9.0` or higher (for example `v22.x.x` or `v24.x.x`).

If you get `command not found`, see [Troubleshooting](#troubleshooting).

---

## Step 3: Make sure you're in the right folder

```bash
pwd
ls -a
```

**Check:** `pwd` shows your repo folder, and `ls -a` lists `.git`, `.gitignore` and `README.md`.

---

## Step 4: Delete the README

The Next.js installer refuses to run in a folder that already has a `README.md` (it wants to create its own). Delete it:

```bash
rm README.md
```

Don't worry about `.gitignore`: the installer will replace it with one made for Next.js.

---

## Step 5: Create the Next.js app

Copy this whole command and run it. **Notice the dot (`.`) after `@latest`.** The dot means "install it right here in this folder". Without it, you'd get a new folder inside your repo, and that breaks the Vercel deploy later.

```bash
npx create-next-app@latest . --js --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
```

What those options mean:

| Option | What it does |
|---|---|
| `--js` | Use JavaScript (not TypeScript) |
| `--tailwind` | Set up Tailwind CSS for styling |
| `--eslint` | Add a tool that catches code mistakes |
| `--app` | Use the App Router (the modern way to build Next.js pages) |
| `--no-src-dir` | Keep the code folders at the top level |
| `--import-alias "@/*"` | A shortcut for imports (you'll use it later) |
| `--use-npm` | Use npm to install packages |

If it asks **`Need to install the following packages... Ok to proceed? (y)`**, type `y` and press Enter.

If it asks any other question, just press **Enter** to accept the default.

This takes a minute or two. React, React DOM, Next.js and Tailwind all get installed for you.

**Check:** it ends with `Success! Created ...`. Run `ls` and you should now see:

```
AGENTS.md  README.md  app  eslint.config.mjs  jsconfig.json  next.config.mjs  node_modules  package-lock.json  package.json  public
```

Quick tour of what matters today:

- `app/page.js` is your home page. **This is the file you'll edit.**
- `app/layout.js` wraps every page (it holds the page title shown in the browser tab).
- `app/globals.css` is where Tailwind gets loaded.
- `node_modules/` holds all the installed packages. Never edit it, and it never goes to GitHub.
- `AGENTS.md` is a notes file for AI coding tools. You can ignore it.

---

## Step 6: Run it on your computer

```bash
npm run dev
```

**Check:** you'll see something like:

```
▲ Next.js 16.x.x
- Local:   http://localhost:3000
✓ Ready
```

Hold **Ctrl** and click `http://localhost:3000` (or type it into your browser). You should see the default Next.js welcome page.

Leave this running. It updates the page automatically every time you save a file.

> If Windows Firewall pops up asking about Node.js, click **Allow**.

---

## Step 7: Put your name on the page

1. In the VS Code file explorer on the left, open `app/page.js`.
2. Select everything in the file (`Ctrl + A`) and delete it.
3. Paste this in, and **replace `Your Name` with your actual name**:

```jsx
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="text-5xl font-bold text-gray-900">Your Name</h1>
    </main>
  );
}
```

4. Save the file (`Ctrl + S`).

**Check:** switch to your browser. The page should now be blank white with your name in big bold letters, right in the middle.

What the Tailwind classes are doing:

| Class | What it does |
|---|---|
| `flex` | Turns on flexbox layout |
| `min-h-screen` | Makes the page at least as tall as the screen |
| `items-center` | Centers vertically |
| `justify-center` | Centers horizontally |
| `bg-white` | White background |
| `text-5xl` | Big text |
| `font-bold` | Bold text |
| `text-gray-900` | Almost-black text color |

### Bonus: change the browser tab title

1. Open `app/layout.js`.
2. Find this part:

```js
export const metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};
```

3. Change `"Create Next App"` to your name, for example `"Jane Wanjiku"`. Save.

**Check:** the browser tab now shows your name.

---

## Step 8: Test the production build

Before deploying, make sure the app builds without errors. This is the same thing Vercel will do, so if it works here, it'll work there.

1. Click into the terminal and press **Ctrl + C** to stop the dev server.
2. Run:

```bash
npm run build
```

**Check:** it finishes with a list of routes and no red errors. If you see an error, read it carefully: it usually tells you the file and line number.

---

## Step 9: Push your code to GitHub

```bash
git status
```

You'll see a list of new and changed files in red. Notice `node_modules` and `.next` are **not** in the list. That's the `.gitignore` doing its job.

Now save everything to Git and push it:

```bash
git add .
git commit -m "Set up Next.js with Tailwind and add my name"
git push
```

**Check:** open your repo on github.com and refresh. You should see the `app` folder, `package.json` and the other new files.

> **If Git asks who you are** (`Please tell me who you are`), run these with your own details, then run the `git commit` command again:
>
> ```bash
> git config --global user.name "Your Name"
> git config --global user.email "you@example.com"
> ```

---

## Step 10: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **Add New...** then **Project**.
3. Find your repo in the list under **Import Git Repository** and click **Import**.
4. Vercel should detect the framework as **Next.js** automatically. Leave all the settings as they are:
   - **Root Directory:** `./`
   - **Build Command, Output Directory, Install Command:** leave on default
5. Click **Deploy**.
6. Wait about a minute. When you see the confetti, click the preview image or **Continue to Dashboard**, then click your domain (something like `your-repo-name.vercel.app`).

**Check:** your live site shows your name in the middle of the page.

**Send your live link in the group chat.**

---

## How updates work from now on

Vercel is now watching your repo. Every time you push to GitHub, it rebuilds and redeploys your site automatically. The loop is:

1. `npm run dev` and make changes
2. Check them in the browser
3. `git add .`
4. `git commit -m "what you changed"`
5. `git push`
6. Wait about a minute and refresh your live link

---

## Troubleshooting

**`node: command not found` or `npm: command not found`**
Close VS Code completely and reopen it. If it still fails, reinstall Node.js from nodejs.org (choose the LTS version) and make sure "Add to PATH" is ticked during install, then restart your computer.

**`The directory ... contains files that could conflict: README.md`**
You skipped Step 4. Run `rm README.md` and run the `create-next-app` command again.

**The app was created inside a new folder instead of your repo**
You missed the dot in Step 5. Ask for help before deleting anything, since the fix depends on what was created.

**`Port 3000 is in use`**
Next.js will switch to port 3001 automatically. Use the link it prints. Or find the other terminal still running `npm run dev` and press Ctrl + C there.

**The page doesn't change when you edit `page.js`**
Make sure you saved (`Ctrl + S`) and that `npm run dev` is still running in the terminal.

**`git push` says `rejected` or `fetch first`**
Your GitHub repo has changes your computer doesn't have. Run:

```bash
git pull --rebase origin main
git push
```

**`git push` says `no upstream branch`**
Run the command Git suggests, usually:

```bash
git push -u origin main
```

**The Vercel deploy fails**
Click the failed deployment and open the **Build Logs**. Then run `npm run build` on your computer: you'll usually see the same error there, and it's easier to fix locally. Push again once it builds.

**Vercel shows a 404 page**
Check that `package.json` and the `app` folder are at the top level of your repo on GitHub, not inside another folder. If they're inside a folder, you missed the dot in Step 5.
