import { expect, it } from "vitest"

import { site, works } from "./site"

it("presents the placeholder photographer Alex Rivera", () => {
  expect(site.name).toBe("Alex Rivera")
})

it("uses the placeholder contact address hello@example.com", () => {
  expect(site.email).toBe("hello@example.com")
})

it("keeps the selected-work gallery frames and spans", () => {
  expect(
    works.map((work) => ({
      src: work.src,
      span: work.span ?? "default",
    }))
  ).toEqual([
    { src: "/images/portrait-1.jpg", span: "tall" },
    { src: "/images/landscape-1.jpg", span: "wide" },
    { src: "/images/street-1.jpg", span: "default" },
    { src: "/images/portrait-2.jpg", span: "default" },
    { src: "/images/detail-1.jpg", span: "tall" },
    { src: "/images/landscape-2.jpg", span: "wide" },
  ])
})
