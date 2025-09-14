import { useMemo, useState } from "react";
import Header from "../../components/header/Header";
import data from "../../data";
import type { MenuItem } from "../../types"; 

import "./Menu.css";

const CATEGORIES = [
  { key: "pizza",     label: "PIZZA"   },
  { key: "pasta",     label: "PASTA"   },
  { key: "dessert",   label: "DESSERT" },
  { key: "getränke",  label: "DRINKS"  },
] as const;

function chunkToColumns<T>(arr: T[], cols: number): T[][] {
  const out: T[][] = Array.from({ length: cols }, () => []);
  arr.forEach((item, i) => out[i % cols].push(item));
  return out;
}

export default function Menu() {
  const [active, setActive] =
    useState<(typeof CATEGORIES)[number]["key"]>("pizza");

  const items = useMemo(
    () => data.filter((d: MenuItem) => d.category === active),
    [active]
  );

  
  const columns = useMemo(() => chunkToColumns(items, 3), [items]);

  return (
    <>
      <Header />

      <section className="menu">
        <div className="menu__container">
          {/* заголовок */}
          <h2 className="menu__title">DELICIOUS MENU</h2>
          <div className="menu__dash" />

          <p className="menu__lead">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
            at velit maximus, molestie est a, tempor magna.
          </p>

          {/* табы */}
          <div className="menu__tabs" role="tablist" aria-label="Categories">
            {CATEGORIES.map(c => (
              <button
                key={c.key}
                role="tab"
                aria-selected={active === c.key}
                className={`menu__tab ${active === c.key ? "is-active" : ""}`}
                onClick={() => setActive(c.key)}
                type="button"
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* список в 3 колонки */}
          <div className="menu__grid">
            {columns.map((col, ci) => (
              <div className="menu__col" key={ci}>
                {col.map((it, i) => (
                  <div className="menu__item" key={`${it.name}-${i}`}>
                    <div className="menu__line">
                      <span className="menu__name">{it.name}</span>
                      <span className="menu__dots" aria-hidden="true" />
                      <span className="menu__price">{it.price}</span>
                    </div>
                    {it.description && (
                      <div className="menu__desc">{it.description}</div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
