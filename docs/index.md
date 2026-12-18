---
layout: home
title: React Picker
---

An iOS-style scroll picker for React.

## Screenshots

### MultiPicker

![MultiPicker demo showing two scrolling columns](assets/multi-picker.png)

### Picker

![Picker demo showing a single scrolling column](assets/picker.png)

## Install

```sh
npm install sh-react-picker
```

React and React DOM 16.8 or newer are required.

## Usage

Import the stylesheet once, then use `Picker` and `MultiPicker`:

```jsx
import { Picker, MultiPicker } from 'sh-react-picker';
import 'sh-react-picker/style.css';

<MultiPicker selectedValue={value} onValueChange={setValue}>
  <Picker>
    <Picker.Item value="1">One</Picker.Item>
    <Picker.Item value="2">Two</Picker.Item>
  </Picker>
</MultiPicker>
```

See the [README](https://github.com/testblank/react-picker#readme) for the full API and examples.
