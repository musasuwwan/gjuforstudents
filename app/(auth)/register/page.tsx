export default function RegisterPage() {
  return (
    <main className="container" style={{ maxWidth: 420, paddingTop: '3rem' }}>
      <h1>Create account</h1>
      <form className="grid" action="/api/auth/register" method="post">
        <input name="name" placeholder="Full name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required minLength={8} />
        <button type="submit">Register</button>
      </form>
    </main>
  );
}
