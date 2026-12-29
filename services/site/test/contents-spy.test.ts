import { expect, test } from "bun:test"
import { sectionAt } from "../src/component/site/contents-spy"

test("short sections stay active at their anchor even when the next heading is in the top third", () => {
  const headings = [
    { id: "desktop", top: -160, margin: 100 },
    { id: "web", top: 100.23, margin: 100 },
    { id: "docker", top: 386.75, margin: 100 },
  ]
  expect(sectionAt(headings, 1200, false, "web")).toBe("web")
})

test("each heading becomes active at its own scroll margin", () => {
  const headings = [
    { id: "desktop", top: -50, margin: 100 },
    { id: "web", top: 80, margin: 60 },
  ]
  expect(sectionAt(headings, 900, false, "desktop")).toBe("desktop")
  expect(sectionAt(headings, 900, true, "web")).toBe("web")
})
