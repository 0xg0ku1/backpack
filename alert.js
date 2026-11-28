const cookies = document.cookie
  .split("; ")
  .filter(cookie =>
    cookie.startsWith("session=") ||
    cookie.startsWith("session.sig=")
  );

alert(cookies.join("\n") || "No matching cookies found");
