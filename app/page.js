"use client"

import { useEffect, useState } from "react";
import MyLists from "./components/MyLists";

export default function Home() {


  return (
    <div>
      <div>
        <MyLists lists={lists} onRemove={handleRemove} />
      </div>
    </div>
  );
}
