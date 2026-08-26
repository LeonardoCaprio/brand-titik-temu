import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6">
      <p className="font-display text-6xl font-semibold text-coffee">404</p>
      <h1 className="mt-4 font-display text-2xl font-medium text-espresso">
        Halaman tidak ditemukan
      </h1>
      <Link
        href="/"
        className="mt-6 rounded-full bg-coffee px-6 py-3 text-sm font-semibold text-cream transition-transform active:scale-[0.98]"
      >
        Kembali ke beranda
      </Link>
    </div>
  );
}
