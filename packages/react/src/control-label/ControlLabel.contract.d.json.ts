// Generated from ControlLabel.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "ControlLabel";
  readonly "status": "beta";
  readonly "description": "The text next to a selection control, which names the option or setting. A building block: Checkbox and Switch use it, and so can Radio and any new control.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "required-indicator"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Matches the control it names: Body/Small, Body/Medium or Body/Large.";
    };
    readonly "required": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Required";
      readonly "description": "Adds an asterisk after the text, in the label’s colour, when the control must be filled in. The control itself is marked required for assistive technology; the asterisk is hidden from it.";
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
  readonly "states": readonly ["default", "disabled"];
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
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
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
      readonly "required": readonly ["true"];
    };
  }];
  readonly "a11y": {
    readonly "role": "none";
    readonly "requires": readonly ["Sits inside the control’s own label element, so the text becomes the control’s accessible name"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Name the option or setting in a few words, in sentence case: what is true when it is on.";
      readonly "example": readonly [{
        readonly "children": "Remember me";
      }];
    }, {
      readonly "text": "Use the size of the control it names.";
      readonly "example": readonly [{
        readonly "size": "small";
        readonly "children": "Small";
      }, {
        readonly "size": "medium";
        readonly "children": "Medium";
      }, {
        readonly "size": "large";
        readonly "children": "Large";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t phrase it as a question or a negative (“Don’t send emails?”).";
      readonly "example": readonly [{
        readonly "children": "Don’t send me emails?";
      }];
    }, {
      readonly "text": "Don’t use it for a field’s label above the input; that is the Form Label.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Control Label";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "container": "Label";
      readonly "required-indicator": "*";
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Control Label";
  };
};
export default contract;
