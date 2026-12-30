import { MongoClient } from "mongodb";

// 요청마다 새로 연결하지 않도록 연결 하나를 만들어 재사용합니다.
// 개발 모드에서는 코드가 바뀔 때마다 모듈이 다시 로드되므로 globalThis에 보관합니다.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  if (!globalForMongo.mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다 (.env.local 확인).");
    }
    globalForMongo.mongoClientPromise = new MongoClient(uri)
      .connect()
      .catch((error) => {
        // 연결에 실패하면 다음 요청에서 다시 시도할 수 있도록 비워 둡니다.
        globalForMongo.mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo.mongoClientPromise;
}

// 날짜별 클릭 수. 하루(한국 시간 기준)마다 링크당 문서 하나.
export type DailyClickDoc = {
  _id: string; // "2026-12-30:github" 형식 (날짜:링크 id)
  date: string; // "2026-12-30"
  linkId: string;
  count: number;
};

export async function getDailyClicksCollection() {
  const client = await getClientPromise();
  // 데이터베이스 이름은 MONGODB_URI 끝의 경로(/linknamu)를 사용합니다.
  return client.db().collection<DailyClickDoc>("daily_clicks");
}

// 오늘 날짜(한국 시간, YYYY-MM-DD). 밤 12시가 지나면 날짜가 바뀌어 클릭 수가 0부터 다시 시작됩니다.
export function todayKST(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}
