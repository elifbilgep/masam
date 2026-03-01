export function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-[var(--card-border)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--light-mid)]">
          &copy; 2026 Wraith Studio. Tüm hakları saklıdır.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-[var(--light-mid)] hover:text-[var(--wraith-gold)] transition-colors no-underline">
            Wraith Ürünleri
          </a>
          <a href="#" className="text-sm text-[var(--light-mid)] hover:text-[var(--wraith-gold)] transition-colors no-underline">
            Hakkımızda
          </a>
          <a href="#" className="text-sm text-[var(--light-mid)] hover:text-[var(--wraith-gold)] transition-colors no-underline">
            Gizlilik
          </a>
        </div>
        <p className="text-sm text-[var(--light-mid)]">
          <span className="text-[var(--wraith-purple)]">Fal AI</span> ile geliştirildi
        </p>
      </div>
    </footer>
  );
}
