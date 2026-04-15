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
    </aside>
      
  )
}