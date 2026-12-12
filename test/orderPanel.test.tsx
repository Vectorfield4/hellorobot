import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import OrderPanel from "../src/shared/ui/order/OrderPanel";

vi.mock("@stylexjs/stylex", () => ({
  create: () => ({}),
  createTheme: () => ({}),
  defineVars: () => new Proxy({}, { get: (_, property) => String(property) }),
  props: () => ({}),
}));

describe("OrderPanel", () => {
  it("offers to clarify price and availability", () => {
    const markup = renderToStaticMarkup(
      createElement(OrderPanel, { productId: 42, productName: "Unitree G1" }),
    );

    expect(markup).toContain("Уточнить цену и наличие");
  });
});
