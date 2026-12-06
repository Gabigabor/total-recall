// Generated from SideSheet.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "SideSheet";
  readonly "status": "beta";
  readonly "description": "A panel that slides in from the side of the screen for a focused task or extra detail, without leaving the page: a title, a close button, the content and a footer for actions. Modal (with a backdrop, the page can’t be used) or not.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["scrim", "container", "header", "title", "close", "content", "footer"];
  readonly "components": {
    readonly "close": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "icon": "close";
      };
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "figma": "Size";
      readonly "description": "Width: Small 20rem (320px), Medium 24rem (384px), Large 30rem (480px); never wider than the screen.";
    };
    readonly "side": {
      readonly "values": readonly ["end", "start"];
      readonly "default": "end";
      readonly "figma": "Side";
      readonly "description": "End (right in left-to-right languages, the default) or Start.";
      readonly "args": {
        readonly "end": {
          readonly "side": "end";
        };
        readonly "start": {
          readonly "side": "start";
        };
      };
    };
    readonly "modal": {
      readonly "values": readonly ["true", "false"];
      readonly "default": "true";
      readonly "figma": "Modal";
      readonly "description": "Modal: a backdrop covers the page, which can’t be used until the sheet closes. Non-modal: the page stays usable.";
      readonly "args": {
        readonly "true": {
          readonly "isModal": true;
        };
        readonly "false": {
          readonly "isModal": false;
        };
      };
    };
  };
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "scrim";
    readonly "property": "fill";
    readonly "token": "color/scrim";
    readonly "when": {
      readonly "modal": readonly ["true"];
    };
  }, {
    readonly "part": "scrim";
    readonly "property": "opacity";
    readonly "token": "opacity/scrim";
    readonly "when": {
      readonly "modal": readonly ["true"];
    };
  }, {
    readonly "part": "container";
    readonly "property": "background";
    readonly "token": "color/surface/overlay";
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
    readonly "property": "width";
    readonly "token": "size/{size}/panel-width";
  }, {
    readonly "part": "header";
    readonly "property": "padding";
    readonly "token": "size/large/padding";
  }, {
    readonly "part": "header";
    readonly "property": "gap";
    readonly "token": "size/large/gap";
  }, {
    readonly "part": "title";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }, {
    readonly "part": "title";
    readonly "property": "textStyle";
    readonly "token": "Title/Large";
  }, {
    readonly "part": "content";
    readonly "property": "padding-x";
    readonly "token": "size/large/padding";
  }, {
    readonly "part": "content";
    readonly "property": "color";
    readonly "token": "color/content/default";
  }, {
    readonly "part": "content";
    readonly "property": "textStyle";
    readonly "token": "Body/Medium";
  }, {
    readonly "part": "footer";
    readonly "property": "padding";
    readonly "token": "size/large/padding";
  }, {
    readonly "part": "footer";
    readonly "property": "gap";
    readonly "token": "size/medium/gap";
  }, {
    readonly "part": "footer";
    readonly "property": "divider";
    readonly "token": "color/border/default";
  }];
  readonly "a11y": {
    readonly "role": "dialog (aria-modal when modal), named by its title";
    readonly "requires": readonly ["A title", "A visible way to close it (the close button) and Escape"];
    readonly "keyboard": readonly ["Escape closes", "Tab stays inside a modal sheet", "Focus returns to the trigger on close"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a side sheet for a task or details that belong to the current page, like editing one item from a list.";
    }, {
      readonly "text": "Put the main action first in the footer, and keep it visible while the content scrolls.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t open a side sheet from another side sheet.";
    }, {
      readonly "text": "Don’t use a modal sheet for information people need to compare with the page; use a non-modal one.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Side Sheet";
    readonly "stateProperty": "State";
  };
  readonly "storybook": {
    readonly "title": "Containers/Side Sheet";
  };
};
export default contract;
