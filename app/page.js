"use client"

import { useEffect, useState } from "react";
import MyLists from "./components/MyLists";

export default function Home() {

  const handleRemove = (showId, listKey) => {
    setLists((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((s) => s.id !== showId),
    }));
  }

  return (
    <div>
      <div>
        <MyLists lists={lists} onRemove={handleRemove} />
      </div>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)}/>
      )}
      <div>
        <header>
          <div>
            <span>
              SHOWSHELF
            </span>
          </div>
          <button onClick={() => setSidebarOpen(true)}>
            My Lists ({totalAdded})
          </button>
        </header>

        <section>
          
        </section>
      </div>
    </div>
  );
}
