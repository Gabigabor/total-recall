// Generated from Tag.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Tag";
  readonly "status": "beta";
  readonly "description": "A compact label for an item’s category, status or a chosen value, in a Tag Group. It can be selected (as a filter) and removed; its colour can carry a status.";
  readonly "category": "data-display";
  readonly "anatomy": readonly ["container", "state-overlay", "icon", "label", "remove", "focus-ring"];
  readonly "icons": {
    readonly "remove": readonly ["close"];
  };
  readonly "iconSlots": {
    readonly "icon": {
      readonly "prop": "icon";
      readonly "figma": "Icon";
      readonly "toggle": "Show icon";
      readonly "default": "filter";
      readonly "description": "Icon before the label, by name from the Icons page.";
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Height: Small 1.25rem (20px), Medium 1.5rem (24px), Large 2rem (32px). Set on Tag Group.";
    };
    readonly "variant": {
      readonly "values": readonly ["neutral", "info", "success", "warning", "error"];
      readonly "default": "neutral";
      readonly "figma": "Variant";
      readonly "description": "Colour role: Neutral for categories and values; Info, Success, Warning and Error when the tag shows a status (Approved, Overdue).";
    };
    readonly "selected": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Selected";
      readonly "description": "A selected tag (with Tag Group selectionMode): the primary fill, whatever its variant.";
      readonly "args": {
        readonly "false": {
          readonly "isSelected": false;
        };
        readonly "true": {
          readonly "isSelected": true;
        };
      };
    };
    readonly "removable": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Removable";
      readonly "description": "Shows a remove button (when the Tag Group has onRemove).";
      readonly "args": {
        readonly "false": {
          readonly "isRemovable": false;
        };
        readonly "true": {
          readonly "isRemovable": true;
        };
      };
    };
  };
  readonly "states": readonly ["default", "hovered", "pressed", "focused", "disabled"];
  readonly "stateTokenNames": {
    readonly "hovered": "hover";
    readonly "pressed": "pressed";
    readonly "focused": "focus";
  };
  readonly "tokens": readonly [{
    readonly "part": "container";
    readonly "property": "height";
    readonly "token": "size/{size}/height";
  }, {
    readonly "part": "container";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding-x";
  }, {
    readonly "part": "container";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "container";
    readonly "property": "corner-radius";
    readonly "token": "size/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "border-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/{variant}/background";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/selected/background";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "colors/state/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/{variant}/border";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "color/selected/border";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "border";
    readonly "token": "colors/border/disabled";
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
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/{variant}/content";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/selected/content";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/{variant}/content";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "color/selected/content";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "remove";
    readonly "property": "color";
    readonly "token": "color/{variant}/content";
    readonly "when": {
      readonly "selected": readonly ["false"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "remove";
    readonly "property": "color";
    readonly "token": "color/selected/content";
    readonly "when": {
      readonly "selected": readonly ["true"];
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "remove";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "remove";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "label";
    readonly "property": "textStyle";
    readonly "token": "Label/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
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
  readonly "a11y": {
    readonly "role": "row in the Tag Group’s grid; selectable tags have aria-selected";
    readonly "requires": readonly ["Short text that names the value", "A remove label (Tag Group removeLabel) when removable"];
    readonly "keyboard": readonly ["Arrow keys: next / previous tag", "Space or Enter: select", "Delete or Backspace: remove"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Keep the text to one or two words.";
      readonly "example": readonly [{
        readonly "variant": "neutral";
        readonly "children": "Design";
      }, {
        readonly "variant": "success";
        readonly "children": "Approved";
      }];
    }, {
      readonly "text": "Use status colours only for status; categories stay neutral.";
      readonly "example": readonly [{
        readonly "variant": "warning";
        readonly "children": "Overdue";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t give every tag a different colour to tell them apart; colour should mean something.";
      readonly "example": readonly [{
        readonly "variant": "info";
        readonly "children": "Design";
      }, {
        readonly "variant": "success";
        readonly "children": "Code";
      }, {
        readonly "variant": "error";
        readonly "children": "Docs";
      }];
    }, {
      readonly "text": "Don’t use a tag as a button; use a button.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Tag";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Data Display/Tag";
  };
};
export default contract;
