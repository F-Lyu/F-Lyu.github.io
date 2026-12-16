(function () {
    "use strict";

    var section = document.getElementById("homepage-news");
    if (!section) return;

    var list = section.querySelector("ul");
    var visibleNewsCount = 10;
    if (!list || list.children.length <= visibleNewsCount) return;

    var archive = document.createElement("details");
    archive.className = "news-archive";
    var summary = document.createElement("summary");
    summary.textContent = "...";
    summary.setAttribute("aria-label", "Show all news");
    summary.title = "Show all news";
    archive.appendChild(summary);

    var olderNews = document.createElement("ul");
    while (list.children.length > visibleNewsCount) {
        olderNews.appendChild(list.children[visibleNewsCount]);
    }
    archive.appendChild(olderNews);
    var more = section.querySelector(".news-more");
    if (more) {
        section.replaceChild(archive, more);
    } else {
        section.appendChild(archive);
    }
}());
