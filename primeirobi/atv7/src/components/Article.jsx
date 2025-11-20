export default function Article({ title, dateISO, dateLabel, paragraphs, image }) {
  return (
    <article>
      <h2>{title}</h2>
      <time dateTime={dateISO}>{dateLabel}</time>

      {paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}

      {image && (
        <figure>
          <img src={image.src} alt={image.alt} width={image.width || 600} />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}
    </article>
  );
}
