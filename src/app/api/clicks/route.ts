import { NextResponse } from "next/server";
import { linkIds } from "@/data/links";
import { getDailyClicksCollection, todayKST } from "@/lib/mongodb";

// 항상 최신 값을 돌려주도록 정적 캐시를 끕니다.
export const dynamic = "force-dynamic";

// 클릭 수는 매일 밤 12시(한국 시간)에 0으로 초기화됩니다.
// 실제로 지우는 대신 날짜별로 따로 세고, 오늘 날짜의 값만 돌려줍니다(지난 기록은 DB에 남음).

// GET /api/clicks → 오늘의 클릭 수 { linkedin: 3, github: 42, instagram: 7, blog: 0 }
export async function GET() {
  try {
    const collection = await getDailyClicksCollection();
    const docs = await collection
      .find({ date: todayKST(), linkId: { $in: linkIds } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(
      linkIds.map((id) => [id, 0]),
    );
    for (const doc of docs) counts[doc.linkId] = doc.count;

    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[GET /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// POST /api/clicks  body: { "id": "github" } → { id: "github", count: 43 } (오늘의 클릭 수)
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계합니다(임의의 키로 DB가 채워지는 것을 막음).
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await getDailyClicksCollection();
    const date = todayKST();
    // 오늘 문서가 없으면 만들고(upsert), count를 원자적으로 1 증가시킵니다.
    const doc = await collection.findOneAndUpdate(
      { _id: `${date}:${id}` },
      { $inc: { count: 1 }, $setOnInsert: { date, linkId: id } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("[POST /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
