function Header({ schoolName }) {
  return (
    <header className="header">
      <p className="school-name">{schoolName}</p>
      <h1 className="page-title">Student Notes Board</h1>
    </header>
  );
}

export default Header;