// auth.js : login, register, logout
const postJson = (url, body) => fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

// logged in? change "Sign In" into "Log out"
const showAccount = async () => {
  const response = await fetch("/api/auth/me");
  if (!response.ok) return;
  const user = await response.json();
  document.querySelectorAll('a[href="register.html"]').forEach((link) => { if (!link.closest("main form")) link.remove(); });
  document.querySelectorAll('header a[href="login.html"]').forEach((link) => {
    link.textContent = `Log out (${user.name})`;
    link.onclick = async (event) => {
      event.preventDefault();
      await postJson("/api/auth/logout", {});
      location.reload();
    };
  });
};

const form = document.getElementById("auth-form");     // only on login/register pages
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const response = await postJson(`/api/auth/${form.dataset.type}`, data);
    if (response.ok) location.href = "index.html";
    else document.getElementById("auth-message").textContent = (await response.json()).msg;
  });
} else {
  showAccount();
}
