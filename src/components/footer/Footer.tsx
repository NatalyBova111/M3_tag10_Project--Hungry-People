import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      © Copyright Mindblister {year}
    </footer>
  );
}
