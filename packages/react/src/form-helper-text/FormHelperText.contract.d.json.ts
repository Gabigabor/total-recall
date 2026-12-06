// Generated from FormHelperText.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "FormHelperText";
  readonly "status": "beta";
  readonly "description": "Text under a form control: a hint while the value is valid, the validation message while it is invalid, always with the error icon before it. A building block: every field and group uses it.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "icon"];
  readonly "layout": {
    readonly "container": {
      readonly "children": readonly ["icon", "text"];
    };
  };
  readonly "props": {
    readonly "invalid": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Invalid";
      readonly "description": "Hint text, or the error message of a failed validation, always with the error icon before it.";
      readonly "args": {
        readonly "false": {
          readonly "isInvalid": false;
        };
        readonly "true": {
          readonly "isInvalid": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "color";
    readonly "token": "color/content/subtle";
    readonly "when": {
      readonly "invalid": readonly ["false"];
      readonly "state": readonly ["default"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "color";
    readonly "token": "color/content/error";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/small/gap";
    readonly "when": {
      readonly "invalid": readonly ["true"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/small/icon-size";
    readonly "when": {
      readonly "invalid": readonly ["true"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/error";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["default"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "invalid": readonly ["true"];
      readonly "state": readonly ["disabled"];
    };
  }];
  readonly "a11y": {
    readonly "role": "text, linked to the control with aria-describedby (inside a field)";
    readonly "requires": readonly ["An error message that says how to fix the value, not just that it is wrong"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use the hint for what helps before typing: format, limits, why it’s needed.";
      readonly "example": readonly [{
        readonly "children": "At least 8 characters, with a number.";
      }];
    }, {
      readonly "text": "In an error, say how to fix the value.";
      readonly "example": readonly [{
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "children": "Add the part after @, e.g. name@example.com.";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t write an error that only says something is wrong.";
      readonly "example": readonly [{
        readonly "invalid": "true";
        readonly "isInvalid": true;
        readonly "children": "Invalid input.";
      }];
    }, {
      readonly "text": "Don’t repeat the label in the hint.";
      readonly "example": readonly [{
        readonly "children": "Enter your email address.";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Form Helper Text";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "container": "Helper text";
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Form Helper Text";
  };
  readonly "icons": {
    readonly "icon": readonly ["error"];
  };
};
export default contract;
