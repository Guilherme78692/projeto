export default function Sidebar({ related }) {
  return (
    <aside>
      <h3>Posts Relacionados</h3>
      <ul>
        {related.map((item) => (
          <li key={item.id}>
            <a href={item.href || "#"}>{item.title}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
