// Generated from RangeCalendar.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "RangeCalendar";
  readonly "status": "beta";
  readonly "description": "A month grid for picking a range of dates: the first and last day, with the days between them highlighted. Arrow keys move between days, Page Up / Page Down between months; days can be unavailable (isDateUnavailable) or outside minValue and maxValue. The first day of the week and the month names follow the locale. Date Range Picker uses it in a Popover.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "header", "title", "previous", "next", "grid", "weekday", "cell", "state-overlay", "focus-ring", "error-message"];
  readonly "components": {
    readonly "previous": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "size": "{size}";
        readonly "icon": "chevron-left";
      };
    };
    readonly "next": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "size": "{size}";
        readonly "icon": "chevron-right";
      };
    };
    readonly "error-message": "FormHelperText";
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Day size: Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px), with the matching text sizes.";
    };
  };
  readonly "states": readonly ["default", "hovered", "pressed", "focused", "selected", "today", "unavailable", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "pressed": "pressed";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "weekday";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
  }, {
    readonly "part": "weekday";
    readonly "property": "size";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "weekday";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
  }, {
    readonly "part": "cell";
    readonly "property": "size";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "cell";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused", "today"];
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
    readonly "part": "cell";
    readonly "property": "background";
    readonly "token": "color/primary/filled/background";
    readonly "when": {
      readonly "state": readonly ["selected"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "color/primary/filled/label";
    readonly "when": {
      readonly "state": readonly ["selected"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "range-background";
    readonly "token": "color/selected/background";
    readonly "when": {
      readonly "state": readonly ["selected"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "state": readonly ["today"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
    readonly "when": {
      readonly "state": readonly ["today"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "state": readonly ["unavailable"];
    };
  }, {
    readonly "part": "cell";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke";
    readonly "token": "colors/focus-ring";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "stroke-width";
    readonly "token": "sizes/focus-ring/width";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "focus-ring";
    readonly "property": "offset";
    readonly "token": "sizes/focus-ring/offset";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }];
  readonly "icons": {
    readonly "previous": readonly ["chevron-left"];
    readonly "next": readonly ["chevron-right"];
  };
  readonly "a11y": {
    readonly "role": "application with a grid of days (React Aria RangeCalendar), named by the visible month";
    readonly "requires": readonly ["An aria-label that says what the date is for (e.g. Check-in date)"];
    readonly "keyboard": readonly ["Arrow keys: next / previous day or week", "Page Up / Page Down: previous / next month (with Shift: year)", "Home / End: start / end of the week", "Enter or Space: start, then end the range"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Limit the range people can pick with minValue and maxValue, and mark days that can’t be booked with isDateUnavailable.";
    }, {
      readonly "text": "Say what the date is for in the aria-label, or in the label of the field that opens it.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t use a calendar for dates far in the past, like a birth date; a date field is quicker.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Range Calendar";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Inputs/Range Calendar";
  };
};
export default contract;
