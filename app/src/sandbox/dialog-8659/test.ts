import { click, q } from "@ariakit/test";
import { expect, test, vi } from "vitest";

function mockScrollbarGutterSupport() {
  const unsupportedCSS: Pick<typeof CSS, "supports"> = {
    supports: () => false,
  };
  return vi
    .spyOn(window, "CSS", "get")
    .mockReturnValue(unsupportedCSS as typeof CSS);
}

async function expectBodyStyleToSurviveClose(paddingFallback = false) {
  const { body } = document;
  await click(q.button("Show dialog"));
  expect(q.dialog("Example")).toBeVisible();
  expect(body).toHaveStyle("overflow: hidden");
  if (paddingFallback) {
    expect(body).toHaveStyle("padding-right: 1024px");
  }
  await click(q.button("Change body style"));
  expect(body.style.getPropertyValue("--example")).toBe("changed");
  await click(q.button("Close"));
  expect(q.dialog.maybe("Example")).not.toBeInTheDocument();
  await expect
    .poll(() => body.style.getPropertyValue("--example"))
    .toBe("changed");
  expect(body).not.toHaveStyle("overflow: hidden");
}

test("scroll lock preserves unrelated body styles without a scrollbar", async () => {
  using _supports = mockScrollbarGutterSupport();
  using _innerWidth = vi
    .spyOn(window, "innerWidth", "get")
    .mockReturnValue(1024);
  using _clientWidth = vi
    .spyOn(document.documentElement, "clientWidth", "get")
    .mockReturnValue(1024);

  await expectBodyStyleToSurviveClose();
});

test("padding fallback preserves unrelated body styles", async () => {
  using _supports = mockScrollbarGutterSupport();
  using _innerWidth = vi
    .spyOn(window, "innerWidth", "get")
    .mockReturnValue(1024);
  using _clientWidth = vi
    .spyOn(document.documentElement, "clientWidth", "get")
    .mockReturnValue(0);

  await expectBodyStyleToSurviveClose(true);
  expect(document.body).not.toHaveStyle("padding-right: 1024px");
});
