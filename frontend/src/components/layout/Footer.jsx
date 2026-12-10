export default function Footer() {
  return <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-slate-800">Service Booking</p>
        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Service Booking
        </p>
      </div>
    </footer>;
}
