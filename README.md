# sh-react-picker

iOS-style scroll picker for React (web). A maintained fork of
[rmc-picker](https://www.npmjs.com/package/rmc-picker), which has not been updated in years.

[![npm version](https://img.shields.io/npm/v/sh-react-picker.svg?style=flat-square)](https://www.npmjs.com/package/sh-react-picker)

## Install

```text
npm install sh-react-picker
```

Requires `react` and `react-dom` >= 16.8 (tested with 18 and 19). Ships ESM, CommonJS and TypeScript types.

## Usage

Import the stylesheet once, then use the components:

```jsx
import { Picker, MultiPicker } from 'sh-react-picker';
import 'sh-react-picker/style.css';

<MultiPicker
  selectedValue={value}
  onValueChange={(v) => setValue(v)}
>
  <Picker indicatorClassName="my-picker-indicator">
    <Picker.Item
      className="my-picker-view-item"
      value="1"
    >
      one
    </Picker.Item>
    <Picker.Item
      className="my-picker-view-item"
      value="2"
    >
      two
    </Picker.Item>
    <Picker.Item
      className="my-picker-view-item"
      value="3"
    >
      three
    </Picker.Item>
  </Picker>
  <Picker indicatorClassName="my-picker-indicator">
    <Picker.Item
      className="my-picker-view-item"
      value="11"
    >
      eleven
    </Picker.Item>
    <Picker.Item
      className="my-picker-view-item"
      value="12"
    >
      twelve
    </Picker.Item>
  </Picker>
</MultiPicker>;
```

`Picker` also works on its own, controlled (`selectedValue`) or uncontrolled (`defaultSelectedValue`).

## API

### MultiPicker props

| name                      | description                           | type              | default |
| ------------------------- | ------------------------------------- | ----------------- | ------- |
| className(web)            | additional css class of root dom node | String            |         |
| prefixCls(web)            | prefix class                          | String            | ''      |
| defaultSelectedValue(web) | default selected values               | string[]/number[] |         |
| selectedValue             | current selected values               | string[]/number[] |         |
| onValueChange             | fire when picker change               | Function(value)   |         |

### Picker props

| name                      | description                           | type            | default |
| ------------------------- | ------------------------------------- | --------------- | ------- |
| className(web)            | additional css class of root dom node | String          |         |
| prefixCls(web)            | prefix class                          | String          | ''      |
| defaultSelectedValue(web) | default selected values               | string/number   |         |
| selectedValue             | current selected values               | string/number   |         |
| onValueChange             | fire when picker change               | Function(value) |         |
| disabled                  | whether picker is disabled            | bool            | false   |
| indicatorClassName        | className of indicator                | String          |
| indicatorStyle            | style of indicator                    | object          |

### Picker.Item props

| name           | description                           | type   | default |
| -------------- | ------------------------------------- | ------ | ------- |
| className(web) | additional css class of root dom node | String |         |
| value          | value of item                         | String |         |

## Development

```
npm install
npm run dev
npm run typecheck
npm test
npm run build
```

While the development server is running, open `/examples/picker.html` or
`/examples/multi-picker.html` to view the demos.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup instructions and pull request
guidelines.

## License

MIT. Based on rmc-picker (MIT).
