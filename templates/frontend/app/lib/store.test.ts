import { expect, test } from "bun:test";
import { useStore } from "./store";

test("store initializes", () => {
  const state = useStore.getState();
  expect(state).toBeDefined();
});
