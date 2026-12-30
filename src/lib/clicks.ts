import "server-only";
import { getDb } from "./mongodb";

type ClickDocument = {
  _id: string;
  count: number;
};

export async function incrementClick(linkId: string) {
  await getDb()
    .collection<ClickDocument>("clicks")
    .updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
}
