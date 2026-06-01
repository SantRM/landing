const path = require("node:path");
const express = require("express");
const {
  site,
  chapters,
  metrics,
  youtubeDocumentaryUrl,
  relatedContent,
  socialLinks
} = require("./data/siteContent");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

app.use(express.static(path.join(__dirname, "..", "public")));
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));
app.use(
  "/vendor/fontawesome",
  express.static(path.join(__dirname, "..", "node_modules", "@fortawesome", "fontawesome-free"))
);

app.locals.site = site;
app.locals.socialLinks = socialLinks;
app.locals.assetVersion = "1.0.6";

app.get("/", (req, res) => {
  res.render("index", {
    pageTitle: site.title,
    chapters,
    metrics,
    youtubeDocumentaryUrl
  });
});

app.get("/contenidos-relacionados", (req, res) => {
  res.render("related", {
    pageTitle: `Contenidos relacionados | ${site.name}`,
    relatedContent
  });
});

module.exports = app;
