"use client";

import Image from "next/image";

export default function MyLists({ lists, onRemove }) {

  return (
    <aside>

      {/* List Header */}
      <div>
        <div>
          <ion-icon name="layers-outline"></ion-icon>
          <h2>My Lists</h2>
        </div>
        {total > 0 && (
          <span>{total}</span>
        )}
      </div>

      {/* List Content */}
      <div>
        {total === 0 ? (
        <div>
          <ion-icon name="tv-outline"></ion-icon>
          <p>Hover over a show<br />to add it to a list</p>
        </div>
      ) : (
        <div>
          {LIST_CONFIG.map(({ key, label, icon, dot, text, border, bg }) => {
            const items = lists[key] || [];
            if (items.length === 0) return null;
            return (
              <div key={key}>

                {/* List label */}
                <div>
                  <ion-icon name={icon} class={`${text} text-sm`}></ion-icon>
                  <span>
                    {label}
                  </span>
                  <span>
                    {items.length}
                  </span>
                </div>

                {/* List items */}
                <ul>
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors group/item">
                      {show.image?.medium ? (
                        <Image
                          src={item.image.medium}
                          alt={item.name}
                          className="w-8 h-11 object-cover rounded-md flex-shrink-0"
                        />
                      ) : (
                        <div/>
                      )}
                    <span>
                      {show.name}
                    </span>
                    <button onClick={() => onRemove(show.id, key)}>
                      <ion-icon name="close-outline" class="text-base"></ion-icon>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    )}
  </div>
</aside>
  );
}