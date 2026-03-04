export default function LoginPage() {
  return (
    <main className="container" style={{ maxWidth: 420, paddingTop: '3rem' }}>
      <h1>Login</h1>
      <form className="grid" action="/api/auth/login" method="post">
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button type="submit">Sign in</button>
      </form>
      <p className="badge">Demo: student@gju.edu / Password123!</p>
    </main>
  );
}
