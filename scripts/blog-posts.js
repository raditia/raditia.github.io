(function () {
  var MAX_POSTS = 3;
  var listEl = document.getElementById("blog-posts");

  function el(tag, props) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (key) {
      if (key === "text") node.textContent = props[key];
      else node.setAttribute(key, props[key]);
    });
    return node;
  }

  fetch("data/posts.json")
    .then(function (r) { if (!r.ok) throw new Error("posts"); return r.json(); })
    .then(function (data) {
      listEl.innerHTML = "";
      data.posts.slice(0, MAX_POSTS).forEach(function (post) {
        var li = el("li", { class: "post" });
        var link = el("a", { href: post.link, target: "_blank", rel: "noopener" });
        link.appendChild(post.image
          ? el("img", { class: "post-image", src: post.image, alt: "", loading: "lazy" })
          : el("span", { class: "post-image" }));
        link.appendChild(el("span", { class: "post-title", text: post.title }));
        li.appendChild(link);
        listEl.appendChild(li);
      });
    })
    .catch(function () {
      listEl.innerHTML = "";
      listEl.appendChild(el("li", { text: "Couldn't load posts." }));
    });
})();
