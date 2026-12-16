(function () {
    "use strict";

    var section = document.getElementById("homepage-news");
    if (!section) return;

    var list = section.querySelector("ul");
    var visibleNewsCount = 10;
    if (!list || list.children.length <= visibleNewsCount) return;

    while (list.children.length > visibleNewsCount) {
        list.removeChild(list.children[visibleNewsCount]);
    }
}());
