export default function Footer() {
  return (
    <footer className="border-t border-line mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10 flex items-center justify-between text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} Cool Click</p>
        <p>Accra, Ghana</p>
      </div>
    </footer>
  );
}
