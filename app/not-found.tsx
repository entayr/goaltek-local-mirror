export default function NotFound() {
  return (
    <main className="min-h-[50vh] flex items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-3xl font-semibold">404 — Page not found</h1>
        <p className="opacity-70 mt-2">The page you’re looking for doesn’t exist.</p>
        <a href="/" className="mt-4 inline-block bg-yellow-400 text-black px-4 py-2 rounded-full">Go Home</a>
      </div>
    </main>
  );
}
