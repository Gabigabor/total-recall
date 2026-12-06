// Generated from Table.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Table";
  readonly "status": "beta";
  readonly "description": "Rows of data in columns, built on React Aria’s Table: sort by a column, select rows (a selection column with a Checkbox), open a row, move with the keyboard, resize columns and load more rows as you scroll. The parts are Table, TableHeader, Column, TableBody, Row, Cell and TableLoadMoreItem.";
  readonly "category": "data-display";
  readonly "anatomy": readonly ["container", "header", "column", "sort-icon", "resizer", "body", "row", "cell", "selection", "checkbox", "empty-state", "loader"];
  readonly "icons": {
    readonly "sort-icon": readonly ["chevron-up", "chevron-down"];
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Row height and text size: Small 2rem (32px) with Body/Small, Medium 2.5rem (40px) with Body/Medium, Large 3rem (48px) with Body/Large.";
    };
    readonly "striped": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Striped";
      readonly "description": "Off: rows are separated by lines. On: every second row is tinted too, for wide tables that are hard to follow across.";
      readonly "args": {
        readonly "false": {
          readonly "isStriped": false;
        };
        readonly "true": {
          readonly "isStriped": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "focused", "selected", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/surface/default";
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "container";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/container-radius";
  }, {
    readonly "part": "header";
    readonly "property": "background";
    readonly "token": "color/surface/header";
  }, {
    readonly "part": "column";
    readonly "property": "height";
    readonly "token": "size/{size}/row-height";
  }, {
    readonly "part": "column";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/cell-padding-x";
  }, {
    readonly "part": "column";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "column";
    readonly "property": "border";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "column";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "column";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "column";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "sort-icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "sort-icon";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "resizer";
    readonly "property": "width";
    readonly "token": "size/handle-width";
  }, {
    readonly "part": "resizer";
    readonly "property": "line";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "row";
    readonly "property": "background";
    readonly "token": "color/surface/default";
    readonly "when": {
      readonly "striped": readonly ["false"];
    };
  }, {
    readonly "part": "row";
    readonly "property": "background";
    readonly "token": "color/surface/striped";
    readonly "when": {
      readonly "striped": readonly ["true"];
    };
  }, {
    readonly "part": "row";
    readonly "property": "highlight";
    readonly "token": "color/highlight/background";
    readonly "when": {
      readonly "state": readonly ["selected"];
    };
  }, {
    readonly "part": "row";
    readonly "property": "overlay";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "focused"];
    };
  }, {
    readonly "part": "row";
    readonly "property": "border";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "cell";
    readonly "property": "height";
    readonly "token": "size/{size}/row-height";
  }, {
    readonly "part": "cell";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/cell-padding-x";
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused", "selected"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "selection";
    readonly "property": "width";
    readonly "token": "size/{size}/row-height";
  }, {
    readonly "part": "empty-state";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "loader";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "row";
    readonly "property": "focus-ring";
    readonly "token": "colors/focus-ring";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "row";
    readonly "property": "focus-ring-width";
    readonly "token": "sizes/focus-ring/width";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }];
  readonly "a11y": {
    readonly "role": "grid (React Aria Table): column headers, rows and cells; sortable columns have aria-sort";
    readonly "requires": readonly ["An aria-label (or aria-labelledby) that names the table", "One column with isRowHeader, whose cell names each row", "A label for each column resizer (resizeLabel)"];
    readonly "keyboard": readonly ["Arrow keys move between rows and cells", "Home / End, Page Up / Page Down", "Space selects a row; Enter opens it (onRowAction)", "Enter on a sortable column header sorts"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Name each row with one row-header column (isRowHeader), usually the first, like the name of a file or person.";
    }, {
      readonly "text": "Turn on the stripes only for wide tables with many columns, where the eye loses the row.";
    }, {
      readonly "text": "Right-align numbers, so their digits line up.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a table for layout, or for a single list of items; use a list or cards.";
    }, {
      readonly "text": "Don’t make every column sortable; sort by the columns people compare.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Table";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Data Display/Table";
  };
  readonly "components": {
    readonly "checkbox": {
      readonly "component": "Checkbox";
      readonly "props": {
        readonly "size": "{size}";
      };
    };
  };
};
export default contract;
