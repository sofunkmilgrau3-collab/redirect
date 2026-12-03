
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  return res.redirect(
    302,
    "https://go.superjogos.io/c/bxbvjd"
  );
}
