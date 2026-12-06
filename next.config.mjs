const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Le portfolio est 100 % statique : `npm run build` génère un dossier `out/`
  // déposable tel quel sur GitHub Pages, Netlify, Vercel, etc.
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages (site projet) sert sous /Mon_potfolio/ :
  //   PAGES_BASE_PATH=/Mon_potfolio npm run build
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
