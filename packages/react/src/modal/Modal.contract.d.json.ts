// Generated from Modal.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: {
  readonly "name": "Modal";
  readonly "status": "beta";
  readonly "description": "A dialog in the middle of the screen, over a backdrop, for a short task or a decision that needs an answer before going on: a title, a close button, the content and a footer for actions. The page can’t be used until it closes.";
  readonly "category": "containers";
  readonly "anatomy": readonly ["scrim", "container", "header", "title", "close", "content", "footer", "action"];
  readonly "components": {
    readonly "close": {
      readonly "component": "IconButton";
      readonly "props": {
        readonly "appearance": "text";
        readonly "variant": "neutral";
        readonly "icon": "close";
      };
      readonly "when": {
        readonly "isDismissable": readonly ["true"];
      };
    };
    readonly "action": {
      readonly "component": "Button";
      readonly "count": 2;
      readonly "each": readonly [{
        readonly "appearance": "outlined";
        readonly "variant": "neutral";
        readonly "children": "Cancel";
      }, {
        readonly "appearance": "filled";
        readonly "variant": "destructive";
        readonly "children": "Delete";
      }];
    };
  };
  readonly "parts": {
    readonly "title": {
      readonly "content": {
        readonly "prop": "title";
        readonly "default": "required";
        readonly "description": "The heading: the question or the task, in a few words. It also names the dialog for screen readers.";
      };
    };
    readonly "content": {
      readonly "content": {
        readonly "prop": "children";
        readonly "default": "none";
        readonly "description": "The content: a short explanation, or a few fields. It scrolls when it is taller than the screen.";
      };
    };
    readonly "footer": {
      readonly "toggle": "showFooter";
      readonly "content": {
        readonly "prop": "footer";
        readonly "default": "none";
        readonly "description": "Actions at the bottom, the main one last, such as Cancel and Delete. They wrap onto a new row when the dialog is narrow.";
      };
    };
  };
  readonly "layout": {
    readonly "container": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "children": readonly ["header", "content", "footer"];
    };
    readonly "header": {
      readonly "direction": "horizontal";
      readonly "align": "center";
      readonly "grow": "title";
      readonly "children": readonly ["title", "close"];
    };
    readonly "content": {
      readonly "direction": "vertical";
      readonly "align": "stretch";
      readonly "slot": "children";
      readonly "children": readonly ["text"];
    };
    readonly "footer": {
      readonly "direction": "horizontal";
      readonly "align": "center";
      readonly "justify": "end";
      readonly "wrap": true;
      readonly "slot": "footer";
      readonly "children": readonly ["action"];
    };
  };
  readonly "props": {
    readonly "size": {
      readonly "values": readonly ["small", "medium", "large"];
      readonly "default": "medium";
      readonly "description": "Width: small 20rem (320px), medium 24rem (384px), large 30rem (480px); never wider than the screen.";
    };
    readonly "isDismissable": {
      readonly "values": readonly ["true", "false"];
      readonly "default": "true";
      readonly "description": "true: the close button, Escape and a click on the backdrop close it. false: no close button; only the footer actions close it, for a decision that needs an answer.";
      readonly "args": {
        readonly "true": {
          readonly "isDismissable": true;
        };
        readonly "false": {
          readonly "isDismissable": false;
        };
      };
    };
  };
  readonly "valueProps": readonly [{
    readonly "prop": "role";
    readonly "default": "dialog";
    readonly "description": "dialog for a task; alertdialog for a decision that interrupts, like confirming a delete, so screen readers announce it at once.";
  }, {
    readonly "prop": "closeLabel";
    readonly "default": "Close";
    readonly "description": "The accessible name of the close button, read by screen readers. Translate it with the rest of the interface.";
  }];
  readonly "states": readonly ["default"];
  readonly "tokens": readonly [{
    readonly "part": "scrim";
    readonly "property": "fill";
    readonly "token": "color/scrim";
  }, {
    readonly "part": "scrim";
    readonly "property": "opacity";
    readonly "token": "opacity/scrim";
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
    readonly "property": "corner-radius";
    readonly "token": "size/overlay/border-radius";
  }, {
    readonly "part": "container";
    readonly "property": "width";
    readonly "token": "size/{size}/panel-width";
  }, {
    readonly "part": "container";
    readonly "property": "margin";
    readonly "token": "size/large/padding";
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
  }];
  readonly "a11y": {
    readonly "role": "dialog with aria-modal (or alertdialog for a decision), named by its title";
    readonly "requires": readonly ["A title", "A way out: the close button and Escape, or a Cancel action when it isn’t dismissable"];
    readonly "keyboard": readonly ["Escape closes a dismissable modal", "Tab stays inside the modal", "Focus returns to the trigger on close"];
  };
  readonly "rules": {
    readonly "do": readonly [{
      readonly "text": "Use a modal for a short task or a decision that must be finished before going on, like confirming a delete.";
    }, {
      readonly "text": "Name the actions after what they do (Delete, Keep) and put the main one last in the footer.";
    }];
    readonly "dont": readonly [{
      readonly "text": "Don’t open a modal from another modal.";
    }, {
      readonly "text": "Don’t use a modal for long forms or content people need to compare with the page; use a side sheet or a page.";
    }];
  };
  readonly "figma": {
    readonly "componentSet": "Modal";
    readonly "stateProperty": "State";
    readonly "text": {
      readonly "title": "Delete project?";
      readonly "content": "The project and its 24 files will be deleted for everyone. You can’t undo this.";
    };
    readonly "codeOnly": readonly ["scrim", "container.margin"];
  };
  readonly "storybook": {
    readonly "title": "Containers/Modal";
  };
};
export default contract;
