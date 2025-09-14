
import type { MenuItem } from "../../types";
import "./MenuList.css";

type Props = { title: string; items: MenuItem[] };

export default function MenuList({ title, items }: Props) {
  return (
    <section className="menulist">
      <h2 className="menulist__title">{title}</h2>
      <div className="menulist__grid">
        {items.map((it) => (
          <article className="menulist__row" key={it.name}>
            <div>
              <div className="menulist__name">{it.name}</div>
              {it.description ? <div className="menulist__desc">{it.description}</div> : null}
            </div>
            <div className="menulist__price">{it.price}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
