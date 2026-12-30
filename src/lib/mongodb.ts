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

export type ClickDoc = {
  _id: string; // 링크 id
  count: number;
};

export async function getClicksCollection() {
  const client = await getClientPromise();
  // 데이터베이스 이름은 MONGODB_URI 끝의 경로(/linknamu)를 사용합니다.
  return client.db().collection<ClickDoc>("clicks");
}
