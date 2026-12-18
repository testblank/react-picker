import { useState } from "react";
import { createRoot } from "react-dom/client";
import "../src/index.css";

import Picker from "../src/Picker";

const itemCount = 10;

function PickerDemo() {
  const [start, setStart] = useState(0);
  const [value, setValue] = useState(String(itemCount / 2));
  const [disabled, setDisabled] = useState(false);

  const items = Array.from({ length: itemCount }, (_, index) => start + index);

  function showNextItems() {
    const nextStart = start + itemCount;
    setStart(nextStart);
    setValue(String(nextStart));
  }

  return (
    <main style={{ background: "#f5f5f9", padding: 10 }}>
      <h1>Picker</h1>
      <div>
        <button type="button" onClick={showNextItems}>
          Show next items
        </button>{" "}
        <button
          type="button"
          onClick={() => setDisabled((current) => !current)}
        >
          {disabled ? "Enable picker" : "Disable picker"}
        </button>
      </div>
      <Picker
        selectedValue={value}
        disabled={disabled}
        onValueChange={(nextValue: string) => setValue(nextValue)}
      >
        {items.map((item) => (
          <Picker.Item key={item} value={String(item)}>
            {start} {item}
          </Picker.Item>
        ))}
      </Picker>
    </main>
  );
}

const container = document.getElementById("__react-content");

if (!container) {
  throw new Error('Missing root element with id "__react-content".');
}

createRoot(container).render(<PickerDemo />);
