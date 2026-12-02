import Brand from './Brand.jsx'

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <Brand className="footer-brand" onClick={() => navigate('home')} />
      <span>SHOW UP. GET STRONGER. REPEAT.</span>
      <span>© 2026 MYFITNESSPAL</span>
    </footer>
  )
}

export default Footer
