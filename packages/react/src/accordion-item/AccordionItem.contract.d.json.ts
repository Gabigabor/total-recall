// Generated from AccordionItem.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "AccordionItem";
  readonly "status": "beta";
  readonly "description": "One section of an Accordion: a header button with the title and a chevron, and the panel it shows or hides. Hovered, Pressed and Focused come from React Aria.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["container", "header", "state-overlay", "title", "icon", "focus-ring", "panel"];
  readonly "icons": {
    readonly "icon": readonly ["chevron-down"];
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Header at least Small 1.5rem (24px), Medium 2rem (32px), Large 2.75rem (44px) high; padding Small 0.75rem (12px), Medium 1rem (16px), Large 1.5rem (24px). Set on the Accordion.";
    };
    readonly "expanded": {
      readonly "values": readonly ["false", "true"];
      readonly "default": "false";
      readonly "figma": "Expanded";
      readonly "description": "Open: the panel shows and the chevron points up.";
      readonly "args": {
        readonly "false": {
          readonly "isExpanded": false;
        };
        readonly "true": {
          readonly "isExpanded": true;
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
    readonly "property": "divider";
    readonly "token": "color/border/default";
  }, {
    readonly "part": "container";
    readonly "property": "divider-width";
    readonly "token": "size/border-width";
  }, {
    readonly "part": "header";
    readonly "property": "min-height";
    readonly "token": "size/{size}/row-height";
  }, {
    readonly "part": "header";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding";
  }, {
    readonly "part": "header";
    readonly "property": "padding-y";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "header";
    readonly "property": "gap";
    readonly "token": "size/{size}/gap";
  }, {
    readonly "part": "state-overlay";
    readonly "property": "fill";
    readonly "token": "colors/state/{state}";
    readonly "when": {
      readonly "state": readonly ["hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "state": readonly ["default", "hovered", "pressed", "focused"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "colors/surface/on-surface/disabled";
    readonly "when": {
      readonly "state": readonly ["disabled"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
    };
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
    };
  }, {
    readonly "part": "icon";
    readonly "property": "size";
    readonly "token": "size/{size}/icon-size";
  }, {
    readonly "part": "icon";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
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
    readonly "part": "panel";
    readonly "property": "padding-x";
    readonly "token": "size/{size}/padding";
    readonly "when": {
      readonly "expanded": readonly ["true"];
    };
  }, {
    readonly "part": "panel";
    readonly "property": "padding-bottom";
    readonly "token": "size/{size}/padding";
    readonly "when": {
      readonly "expanded": readonly ["true"];
    };
  }, {
    readonly "part": "panel";
    readonly "property": "color";
    readonly "token": "color/content/default";
    readonly "when": {
      readonly "expanded": readonly ["true"];
    };
  }, {
    readonly "part": "panel";
    readonly "property": "textStyle";
    readonly "token": "Body/Small";
    readonly "when": {
      readonly "size": readonly ["small"];
      readonly "expanded": readonly ["true"];
    };
  }, {
    readonly "part": "panel";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
    readonly "when": {
      readonly "size": readonly ["medium"];
      readonly "expanded": readonly ["true"];
    };
  }, {
    readonly "part": "panel";
    readonly "property": "textStyle";
    readonly "token": "Body/Large";
    readonly "when": {
      readonly "size": readonly ["large"];
      readonly "expanded": readonly ["true"];
    };
  }];
  readonly "a11y": {
    readonly "role": "heading containing a button (aria-expanded, aria-controls) and a region panel";
    readonly "requires": readonly ["A title in every item"];
    readonly "keyboard": readonly ["Enter / Space opens or closes"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Write titles that say what is inside, so people can find the right section without opening them all.";
      readonly "example": readonly [{
        readonly "title": "Can I change my plan later?";
        readonly "expanded": "true";
      }];
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t put actions people need often in a closed item.";
      readonly "example": readonly [{
        readonly "title": "Actions";
        readonly "expanded": "false";
      }];
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Accordion Item";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Accordion Item";
  };
};
export default contract;
