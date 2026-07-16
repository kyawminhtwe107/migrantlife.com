export function SiteFooter() {
  return (
    <footer className="mt-10 flex flex-col gap-3 border-t border-ink/10 pt-8 text-sm text-ink/55 sm:flex-row sm:items-center sm:justify-between">
      <p>Migrant Life</p>
      <div className="flex flex-wrap items-center gap-4">
        <a href="/" className="transition hover:text-tide">
          Home
        </a>
        <a href="/privacy" className="transition hover:text-tide">
          Privacy
        </a>
        <a href="/delete-account" className="transition hover:text-tide">
          Delete Account
        </a>
        <a href="/delete-user-data" className="transition hover:text-tide">
          Delete User Data
        </a>
        <span>Support, reminders, services, and places for life in Thailand.</span>
      </div>
    </footer>
  );
}
