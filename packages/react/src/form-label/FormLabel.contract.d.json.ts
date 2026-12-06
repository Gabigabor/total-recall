// Generated from FormLabel.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "FormLabel";
  readonly "status": "beta";
  readonly "description": "The label of a form control. A building block: Text Field and Select use it, and so can any new field.";
  readonly "category": "inputs";
  readonly "anatomy": readonly ["container", "required-indicator"];
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Matches the field it labels: Label/Small, Label/Medium or Label/Large.";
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
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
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
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
      readonly "required": readonly ["true"];
    };
  }, {
    readonly "part": "required-indicator";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
      readonly "required": readonly ["true"];
    };
  }];
  readonly "a11y": {
    readonly "role": "label";
    readonly "requires": readonly ["Inside a field it is linked automatically; on its own, point it at the control with htmlFor"];
    readonly "keyboard": readonly [];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Name what to enter in one or two words, in sentence case.";
      readonly "example": readonly [{
        readonly "children": "Email address";
      }];
    }, {
      readonly "text": "Use the size of the field it labels.";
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
      readonly "text": "Don’t end a label with a colon or write it in capitals.";
      readonly "example": readonly [{
        readonly "children": "EMAIL ADDRESS:";
      }];
    }, {
      readonly "text": "Don’t replace the label with a placeholder; the label stays visible while the user types.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Form Label";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "container": "Label";
      readonly "required-indicator": "*";
    };
  };
  readonly "storybook": {
    readonly "title": "Inputs/Form Label";
  };
};
export default contract;
