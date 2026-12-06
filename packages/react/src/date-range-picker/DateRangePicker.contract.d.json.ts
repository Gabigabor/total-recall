// Generated from DateRangePicker.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "DateRangePicker";
  readonly "status": "beta";
  readonly "description": "Two date fields, the start and the end of a period, with a calendar button: type the dates, or pick both from a Range Calendar that opens in a Popover. Every Date Field option works (min/max, unavailable dates, granularity, locale).";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "label", "field", "segment", "separator", "button", "description", "error-message", "state-overlay", "focus-ring", "popover", "calendar"];
  readonly "components": {
    readonly "label": {
      readonly "component": "FormLabel";
      readonly "props": {
        readonly "size": "{size}";
        readonly "required": "{required}";
      };
    };
    readonly "description": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "invalid": "false";
      };
      readonly "when": {
        readonly "invalid": readonly ["false"];
      };
    };
    readonly "error-message": {
      readonly "component": "FormHelperText";
      readonly "props": {
        readonly "invalid": "true";
      };
      readonly "when": {
        readonly "invalid": readonly ["true"];
      };
    };
    readonly "popover": {
      readonly "component": "Popover";
      readonly "overlay": true;
    };
    readonly "calendar": {
      readonly "component": "RangeCalendar";
      readonly "props": {
        readonly "size": "{size}";
      };
      readonly "overlay": true;
    };
    readonly "button": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "size": {
          readonly "size": {
            readonly "small": "xsmall";
            readonly "medium": "small";
            readonly "large": "medium";
          };
        };
        readonly "icon": "calendar";
      };
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["label", "field", "description", "error-message"];
    };
    readonly "field": {
      readonly "children": readonly ["state-overlay", "segment", "separator", "button", "focus-ring"];
      readonly "justify": "space-between";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Field height: Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px).";
    };
    readonly "invalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Invalid";
      readonly "description": "Shows the error border and the error message instead of the helper text.";
      readonly "args": {
        readonly "false": {
          readonly "isInvalid": false;
        };
        readonly "true": {
          readonly "isInvalid": true;
        };
      };
    };
    readonly "required": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Required";
      readonly "description": "It must be filled in: an asterisk after the label, and a required check on submit (the error message then says what is missing).";
      readonly "args": {
        readonly "false": {
          readonly "isRequired": false;
        };
        readonly "true": {
          readonly "isRequired": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/stack-gap";
  }, {
    readonly "part": "field";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "field";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "field";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "field";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "field";
    readonly "property": "background";
    readonly "token": "color/surface/default";
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/default";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "color/border/error";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "placeholder-color";
    readonly "token": "color/content/placeholder";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "placeholder-color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/hover";
    readonly "when": {
      readonly "state": readonly ["hovered"];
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
  }, {
    readonly "part": "segment";
    readonly "property": "background";
    readonly "token": "color/selected/background";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "segment";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
    readonly "when": {
      readonly "state": readonly ["focused"];
    };
  }, {
    readonly "part": "field";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "separator";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "focused"];
    };
  }, {
    readonly "part": "separator";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }];
  readonly "a11y": {
    readonly "role": "group with two date inputs and a button that opens a dialog with a range calendar";
    readonly "requires": readonly ["A visible label", "An error message that says what to fix", "The calendar button’s label (calendarLabel)"];
    readonly "keyboard": readonly ["Tab: the segments, then the calendar button", "Alt + Down (or the button): open the calendar", "In the calendar: arrow keys, Enter to pick the start, then the end, Escape to close"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use it when people may want to see the days around a date (weekdays, a free slot); for a date they know by heart, like a birth date, a Date Field is enough.";
      readonly "example": readonly [{
        readonly "label": "Stay";
      }];
    }, {
      readonly "text": "Mark days that can’t be picked with isDateUnavailable and minValue, so the calendar and the field agree.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t show the calendar without the typed field; typing is quicker for many people.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Date Range Picker";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "segment": "12/06/2026";
      readonly "separator": "–";
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Date Range Picker";
  };
  readonly "icons": {
    readonly "button": readonly ["calendar"];
  };
};
export default contract;
