function Footer({ schoolName, year }) {
  return (
    <footer className="footer">
      <p>&copy; {year} {schoolName}</p>
    </footer>
  );
}

export default Footer;