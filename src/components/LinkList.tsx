"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links } from "@/data/links";

type Counts = Record<string, number>;

export default function LinkList() {
  // 데이터를 받기 전에는 모두 0회로 표시
  const [counts, setCounts] = useState<Counts>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Counts) => {
        if (cancelled) return;
        setCounts((prev) => {
          const next = { ...prev };
          for (const link of links) {
            const fetched = data[link.id];
            if (typeof fetched !== "number") continue;
            // 응답이 오기 전에 이미 눌러서 값이 올라간 카드는 더 큰 값을 유지
            next[link.id] = Math.max(fetched, prev[link.id] ?? 0);
          }
          return next;
        });
      })
      .catch((error) => console.error("클릭 수를 불러오지 못했습니다:", error));
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 (링크는 새 탭에서 열림)
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    // keepalive: 페이지를 떠나는 중에도 요청이 끝까지 전송되도록
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { count: number }) => {
        // 서버에 저장된 실제 값으로 맞춤
        setCounts((prev) => ({ ...prev, [id]: data.count }));
      })
      .catch((error) => {
        console.error("클릭 수를 저장하지 못했습니다:", error);
        // 저장에 실패하면 올렸던 1을 되돌림
        setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 1) - 1) }));
      });
  }

  return (
    <ul className="mt-12 flex flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            icon={link.icon}
            iconColor={link.iconColor}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
