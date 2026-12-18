import { useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";

import MultiPicker from "../src/MultiPicker";
import Picker from "../src/Picker";

const columns = [
  [
    ["1", "one"],
    ["2", "two"],
    ["3", "three"],
    ["4", "four"],
    ["5", "five"],
    ["6", "six"],
    ["7", "seven"],
    ["8", "eight"],
  ],
  [
    ["11", "eleven"],
    ["12", "twelve"],
    ["13", "thirteen"],
    ["14", "fourteen"],
    ["15", "fifteen"],
    ["16", "sixteen"],
    ["17", "seventeen"],
    ["18", "eighteen"],
  ],
] as const;

function MultiPickerDemo() {
  const [value, setValue] = useState<string[]>(["1", "11"]);

  return (
    <main style={{ background: "#f5f5f9", padding: 10 }}>
      <h1>MultiPicker</h1>
      <p>Selected values: {value.join(", ")}</p>
      <MultiPicker
        selectedValue={value}
        onValueChange={(nextValue) => setValue(nextValue)}
      >
        {columns.map((items, columnIndex) => (
          <Picker
            key={columnIndex}
            indicatorClassName="my-picker-indicator"
          >
            {items.map(([itemValue, label]) => (
              <Picker.Item
                key={itemValue}
                className="my-picker-view-item"
                value={itemValue}
              >
                {label}
              </Picker.Item>
            ))}
          </Picker>
        ))}
      </MultiPicker>
    </main>
  );
}

const container = document.getElementById("__react-content");

if (!container) {
  throw new Error('Missing root element with id "__react-content".');
}

createRoot(container).render(<MultiPickerDemo />);
