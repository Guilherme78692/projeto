export default function Footer({ year, email }) {
  return (
    <footer>
      <p>&copy; {year} - Todos os direitos reservados.</p>
      <p>Contato: {email}</p>
    </footer>
  );
}
