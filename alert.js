const userSessionCookie = document.cookie
  .split("; ")
  .filter(cookie => cookie.startsWith("USER_SESSION="));

alert(userSessionCookie.join("\n") || "Accessing USER_SESSION cookie Denied");
