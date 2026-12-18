// @vitest-environment jsdom
import * as React from "react";
import { describe, it, expect, afterEach } from "vitest";
import { render, cleanup, fireEvent } from "@testing-library/react";
import { Picker, MultiPicker } from "../src";

afterEach(cleanup);

describe("Picker", () => {
  it("renders items and marks the selected one", () => {
    const { container } = render(
      <Picker selectedValue="2">
        <Picker.Item value="1">one</Picker.Item>
        <Picker.Item value="2">two</Picker.Item>
        <Picker.Item value="3">three</Picker.Item>
      </Picker>
    );
    const items = container.querySelectorAll(".rmc-picker-item");
    expect(items).toHaveLength(3);
    const selected = container.querySelector(".rmc-picker-item-selected");
    expect(selected?.textContent).toBe("two");
  });

  it("falls back to the first item when no value is given", () => {
    const { container } = render(
      <Picker>
        <Picker.Item value="a">A</Picker.Item>
        <Picker.Item value="b">B</Picker.Item>
      </Picker>
    );
    expect(container.querySelector(".rmc-picker-item-selected")?.textContent).toBe("A");
  });

  it("honours defaultSelectedValue when uncontrolled", () => {
    const { container } = render(
      <Picker defaultSelectedValue="b">
        <Picker.Item value="a">A</Picker.Item>
        <Picker.Item value="b">B</Picker.Item>
      </Picker>
    );
    expect(container.querySelector(".rmc-picker-item-selected")?.textContent).toBe("B");
  });

  it("follows selectedValue changes when controlled", () => {
    const tree = (v: string) => (
      <Picker selectedValue={v}>
        <Picker.Item value="a">A</Picker.Item>
        <Picker.Item value="b">B</Picker.Item>
      </Picker>
    );
    const { container, rerender } = render(tree("a"));
    rerender(tree("b"));
    expect(container.querySelector(".rmc-picker-item-selected")?.textContent).toBe("B");
  });

  it("unmounts without errors", () => {
    const { unmount } = render(
      <Picker selectedValue="1">
        <Picker.Item value="1">one</Picker.Item>
      </Picker>
    );
    expect(() => unmount()).not.toThrow();
  });

  it("updates disabled behavior when the prop changes", () => {
    const tree = (disabled: boolean) => (
      <Picker disabled={disabled} selectedValue="a">
        <Picker.Item value="a">A</Picker.Item>
        <Picker.Item value="b">B</Picker.Item>
      </Picker>
    );
    const { container, rerender } = render(tree(true));
    const picker = container.querySelector(".rmc-picker");
    const content = container.querySelector(".rmc-picker-content");

    if (!(picker instanceof HTMLElement) || !(content instanceof HTMLElement)) {
      throw new Error("Picker root was not rendered.");
    }

    const initialTransform = content.style.transform;
    fireEvent.mouseDown(picker, { pageY: 100 });
    fireEvent.mouseMove(picker, { pageY: 66 });
    expect(content.style.transform).toBe(initialTransform);

    rerender(tree(false));
    fireEvent.mouseDown(picker, { pageY: 100 });
    fireEvent.mouseMove(picker, { pageY: 66 });
    expect(content.style.transform).not.toBe(initialTransform);
  });
});

describe("MultiPicker", () => {
  it("renders one column per Picker", () => {
    const { container } = render(
      <MultiPicker selectedValue={["1", "11"]}>
        <Picker>
          <Picker.Item value="1">one</Picker.Item>
          <Picker.Item value="2">two</Picker.Item>
        </Picker>
        <Picker>
          <Picker.Item value="11">eleven</Picker.Item>
          <Picker.Item value="12">twelve</Picker.Item>
        </Picker>
      </MultiPicker>
    );
    expect(container.querySelectorAll(".rmc-picker")).toHaveLength(2);
    const selected = Array.from(
      container.querySelectorAll(".rmc-picker-item-selected")
    ).map((n) => n.textContent);
    expect(selected).toEqual(["one", "eleven"]);
  });
});
