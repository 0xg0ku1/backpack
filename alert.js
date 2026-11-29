const cookies = document.cookie
  .split("; ")
  .filter(cookie =>
    cookie.startsWith("USER_SESSION=")
  );

alert(cookies.join("\n") || "Accessing USER_SESSION cookie Denied");
