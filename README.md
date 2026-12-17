# HTML Practical File

**Student Name:** Gautam Manchanda  
**Roll Number:** 2610998548  
**University:** Chitkara University

This project is my HTML practical file. The homepage (`index.html`) lists all 8 practicals. Practical 1 is a theory PDF and Practicals 2 to 8 are separate HTML pages that show the complete, copyable source code and link to the live output.

## Practicals

| No. | Lab | Practical | Opens |
|-----|-----|-----------|-------|
| 1 | 1–2 | Client–Server Architecture and HTTP Requests and Responses Using Browser Developer Tools (Theory) | `practical1.pdf` |
| 2 | 3–6 | Blog Webpage Using Semantic HTML | `practical2.html` |
| 3 | 7–10 | Contact Form, Product Table, Favicon and Meta Tags | `practical3.html` |
| 4 | 11–12 | Internal, External and Inline CSS with Selectors and Specificity | `practical4.html` |
| 5 | 13–16 | CSS Text Formatting, Box Model and CSS Units | `practical5.html` |
| 6 | 17–20 | Responsive Navigation Bar Using Flexbox and Media Queries | `practical6.html` |
| 7 | 21–26 | Hover Effects, Pseudo-elements and CSS Animation | `practical7.html` |
| 8 | 27–30 | Bootstrap Grid Layout and Deploying a Static Website to GitHub Pages | `practical8.html` |

Each practical page (2 to 8) contains the aim, the concepts demonstrated, a **Run the Output** button, the full source code with syntax highlighting and a **Copy code** button, and a **Back to Home** link.

## Folder Structure

```
html-practical-file/
├── index.html            Homepage (the index of all 8 practicals)
├── practical1.pdf        Practical 1: theory PDF
├── practical2.html       Practical 2 page (code + link to output)
├── practical3.html
├── practical4.html
├── practical5.html
├── practical6.html
├── practical7.html
├── practical8.html
├── README.md
├── .nojekyll             Tells GitHub Pages to serve the files as they are
├── css/
│   ├── site.css          Styles of the homepage and practical pages
│   └── syntax.css        Syntax highlighting colours
├── js/
│   └── site.js           "Copy code" buttons
├── assets/
│   ├── logo.svg          Logo placeholder (replace with the college logo)
│   └── favicon.svg       Icon of the homepage
└── demos/                The actual runnable practicals
    ├── practical2/       index.html, about.html, images/blog-banner.svg
    ├── practical3/       index.html, favicon.svg
    ├── practical4/       index.html, style.css
    ├── practical5/       index.html
    ├── practical6/       index.html
    ├── practical7/       index.html, images/sample.svg
    └── practical8/       index.html
```

## How to Open the Project on a Computer

1. Extract the ZIP file (if you downloaded it as a ZIP).
2. Open the folder and double-click **`index.html`**. It opens in your default browser.
3. Click any practical card. Practical 1 opens the PDF; Practicals 2 to 8 open their own pages.

No installation or server is needed. Keep all files and folders together, because every link uses a relative path.

To run a practical on its own, open `demos/practicalN/index.html` (for example `demos/practical6/index.html`). Practical 8 loads Bootstrap from a CDN, so it needs an internet connection to look styled.

## How to Upload to GitHub and Publish with GitHub Pages

1. Create a new **public** repository on GitHub (for example `html-practical-file`).
2. Upload the **contents** of this folder so that `index.html` is in the root of the repository. You can use **Add file → Upload files** on GitHub, or the terminal:

   ```bash
   git init
   git add .
   git commit -m "Add HTML practical file"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In the repository open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **main** and folder **/ (root)**, then click **Save**.
5. After a minute or two the site is live at:

   ```
   https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
   ```

`index.html` is in the root, so the homepage loads automatically when the link is opened. Practical 1 is served from `practical1.pdf` in the same folder.

## Changing the College Logo

The homepage and the practical pages show `assets/logo.svg` as a logo placeholder. To use the official logo, save it as `assets/logo.png` (or replace `assets/logo.svg`) and, if you use the PNG, change `logo.svg` to `logo.png` in the `<img>` tag near the top of `index.html` and `practical2.html` to `practical8.html`.

## Technologies Used

HTML5, CSS3, JavaScript (small scripts only where a practical needs them) and Bootstrap 5.3 (Practical 8 only, loaded from the jsDelivr CDN). The code on the practical pages is highlighted in advance, so no external library is needed to view it.
