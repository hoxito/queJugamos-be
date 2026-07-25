import * as assert from "node:assert/strict";
import { describe, it } from "node:test";
import { gameCommentsCacheKey } from "../games/games.cache-keys";
import { CommentsService } from "./comments.service";

describe("CommentsService.list", () => {
  it("uses the shared game comments cache key", async () => {
    let cacheKey: string | undefined;
    const cache = {
      getJson: (key: string) => {
        cacheKey = key;
        return Promise.resolve([]);
      }
    };
    const service = new CommentsService({} as never, {} as never, cache as never);

    await service.list("chess");

    assert.equal(cacheKey, gameCommentsCacheKey("chess"));
  });
});
