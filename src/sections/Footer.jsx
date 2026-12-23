export default function Footer({ name, backToTop }) {
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {name}
      </span>
      <a href="#home">{backToTop}</a>
    </footer>
  );
}
