export default function Navigation({ links }) {
  return (
    <nav>
      <ul>
        {links.map((l, i) => (
          <li key={i}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
