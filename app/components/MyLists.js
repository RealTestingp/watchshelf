"use client";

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
                  <ion-icon name={icon} class={dot}></ion-icon>
                </div>
            )
          }
        </div>
      )
      </div>
    </aside>
  )
}