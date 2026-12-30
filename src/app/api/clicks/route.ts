import { NextResponse } from "next/server";
import { linkIds } from "@/data/links";
import { getClicksCollection } from "@/lib/mongodb";

// 항상 최신 값을 돌려주도록 정적 캐시를 끕니다.
export const dynamic = "force-dynamic";

// GET /api/clicks → { github: 42, instagram: 7, blog: 0 }
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection.find({ _id: { $in: linkIds } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(
      linkIds.map((id) => [id, 0]),
    );
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[GET /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// POST /api/clicks  body: { "id": "github" } → { id: "github", count: 43 }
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
    const collection = await getClicksCollection();
    // 문서가 없으면 만들고(upsert), count를 원자적으로 1 증가시킵니다.
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("[POST /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
