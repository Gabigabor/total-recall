/**
 * Component contract schema.
 *
 * A contract is one machine-readable file per component (Button.contract.json) that says what
 * the component is, which props and states it has, and exactly which tokens each part uses
 * in each combination. TypeScript props say what compiles; the contract says what is correct.
 *
 * The same file feeds:
 *   - the component itself (prop types and defaults are derived from it),
 *   - packages/contracts/scripts/build.mjs (validation + contracts.json),
 *   - Storybook docs, the Figma generator and Claude skills.
 *
 * Contracts are JSON. contract.schema.json describes the same shape for editors (add
 * "$schema" to the file), and `pnpm contracts` generates <Name>.contract.d.json.ts next to
 * each one, so importing the JSON gives these types with their exact literal values.
 */

/**
 * alpha: being built, not for products. beta: complete and usable; props can still change.
 * stable: beta + reviewed docs and a zeroheight page; breaking changes only through deprecation.
 * deprecated: don't use in new work; needs `deprecation`. See docs/storybook-conventions.md.
 */
export type ContractStatus = 'alpha' | 'beta' | 'stable' | 'deprecated';

/** Required when status is deprecated, and only then. */
export interface Deprecation {
  /** Why, in one sentence. */
  reason: string;
  /** Contract name of the component to use instead, when there is one. */
  replacedBy?: string;
  /** When it will be removed: a version or a date (YYYY-MM-DD). */
  removal: string;
}

/**
 * One variant property, e.g. appearance: filled | outlined | text. Its key is the component prop, and
 * Figma and Storybook use that exact name and these values. Only a key that stands for several props
 * at once (a checkbox's `checked`) differs: `args` then names them, and those are the properties.
 */
export interface VariantProp {
  values: readonly string[];
  default: string;
  description?: string;
  /**
   * For props that are React Aria booleans in code: the component props each value stands for,
   * e.g. { false: { isSelected: false }, true: { isSelected: true } }.
   */
  args?: Readonly<Record<string, Readonly<Record<string, string | number | boolean>>>>;
}

/**
 * One design value of one part.
 *
 * `token` is a token path with slashes:
 *   - relative to the contract's category collection: 'color/{variant}/{appearance}/label'
 *     → inputs.color.primary.filled.label
 *   - or absolute when it starts with a collection key: 'colors/focus-ring'
 *     (only the shared tokens may be used this way: focus ring, state overlays, disabled
 *     colours; see $extensions["io.total-recall"].sharedTokens in the token JSON)
 *   - or a text style name when property is 'textStyle': 'Label/Medium'
 *
 * `{prop}` placeholders are filled from the current combination; `{state}` too, after
 * renaming through `stateTokenNames`.
 *
 * `when` limits the binding to combinations whose values are all in the listed sets.
 */
export interface TokenBinding {
  part: string;
  property: string;
  token: string;
  when?: Readonly<Record<string, readonly string[]>>;
}

/** A usage rule, optionally with a live example shown on the Docs page. */
export interface ContractRule {
  text: string;
  /** One entry per component instance, as its props; `children` is the label. */
  example?: readonly Readonly<Record<string, string | number | boolean>>[];
  /** Where the example sits; 'auto' follows figma.lockLightMode. */
  background?: 'auto' | 'surface' | 'inverse';
}

export interface IconSlotSpec {
  /** The component prop that takes the icon, e.g. 'leadingIcon'. */
  prop: string;
  /** Optional slots only: the Figma boolean (and Storybook switch) that shows the icon: show + the prop, showLeadingIcon. */
  toggle?: string;
  /** The icon shown by default, a name from packages/icons/icons.json. */
  default: string;
  description: string;
}

/**
 * A part that is another component, with the variant it shows. Each prop value is a literal
 * ('text'), the parent's value ('{size}'), or a map from one parent prop's values
 * ({ size: { small: 'xsmall', medium: 'small' } }). Keys are the nested component's props, its
 * icon-slot props (an icon name), 'children' (its label text) or 'state'. Without 'state', the
 * part is disabled when the parent is.
 */
export type Corners = 'start' | 'end' | 'joined';
/** A nested prop's value: a literal, the parent's value ('{size}') or a map from one parent prop's values. */
export type NestedPropValue = string | Readonly<Record<string, Readonly<Record<string, string>>>>;

export interface ComponentRef {
  component: string;
  props?: Readonly<Record<string, NestedPropValue>>;
  /**
   * Joined to a neighbour: only the start (or end) corners stay rounded, like a split button.
   * joined: the instances of `count` touch along the parent's direction, so only the outer corners
   * of the first and last stay rounded (an attached group). Can follow a parent prop, with none to
   * keep every corner: { isAttached: { true: 'joined', false: 'none' } }.
   */
  corners?: Corners | Readonly<Record<string, Readonly<Record<string, Corners | 'none'>>>>;
  /** Opens over the page (a menu, a popover): not drawn inside the Figma component. */
  overlay?: boolean;
  /** How many instances Figma draws (menu items, tabs, a group's items). Default 1. */
  count?: number;
  /** The props of each instance in turn, over `props`: one entry per instance of `count` (a card's sample actions). Values as in `props`. */
  each?: readonly Readonly<Record<string, NestedPropValue>>[];
  /** Shown only in these combinations (like a token binding's when), e.g. an error message only when invalid. */
  when?: Readonly<Record<string, readonly string[]>>;
  /** The Figma boolean (on by default) that hides the part, an optional one or one a parent shows instead: show + the prop, showErrorMessage. */
  toggle?: string;
  /** Parts of the nested component switched off here, each by its own `toggle`, e.g. a checkbox's error message in a group. */
  hide?: readonly string[];
  /** The component prop whose text the part shows, listed in the props table of the docs page. */
  content?: ContentSpec;
}

/**
 * A plain part (not another component) that shows a prop's content: a card's title, description, footer, content.
 * In Figma a text part gets a text property named after the prop and the toggle; a slot part only the toggle.
 */
export interface PartSpec {
  /** The Figma boolean (on by default) that hides it, show + the content's prop, for a part code leaves out without its prop. */
  toggle?: string;
  content: ContentSpec;
}

export interface ContentSpec {
  /** The component prop that takes the text, e.g. 'errorMessage'. */
  prop: string;
  /** What applies when it is left out, in words: 'none', 'required', 'required with isInvalid'. */
  default: string;
  description: string;
}

/**
 * A prop that takes the component's own value (an option's name, the text in a field), so it isn't a variant. It
 * has a Figma property only when figma.textProps draws it.
 */
export interface ValuePropSpec {
  /** The component prop, e.g. 'defaultValue'. */
  prop: string;
  /** What applies when it is left out, in words: 'none', 'required'. */
  default: string;
  description: string;
}

export interface TextPropSpec {
  /** The anatomy part that shows the text. */
  part: string;
  /** The part's token property with this text's colour, e.g. 'placeholder-color'. */
  color: string;
  /** Sample text. */
  text: string;
  /** Whether a new instance shows it. */
  shown: boolean;
  /** A multi-line field's lines (a textarea's rows default): the text fills its part's width, wraps and is at least this tall. */
  lines?: number;
}

/**
 * A part the browser draws itself, unstyled (a textarea's resize grip). It has no tokens; code marks
 * where it appears with an empty aria-hidden span, Figma draws a fixed vector of this shape to show it exists.
 */
export interface NativePartSpec {
  /** resize-grip: two diagonal lines in the bottom-right corner of the part that holds it. */
  shape: 'resize-grip';
  /** Drawn only in these combinations (a disabled textarea can't be resized). */
  when?: Readonly<Record<string, readonly string[]>>;
}

/**
 * A value that can follow the props: a literal ('vertical'), a prop's value ('{orientation}'),
 * or a map from one prop's values ({ orientation: { horizontal: 'horizontal', vertical: 'vertical' } }).
 */
export type PropDrivenValue = string | Readonly<Record<string, Readonly<Record<string, string>>>>;

/** A part that holds other parts: its children, in order, and how they are laid out. */
export interface LayoutNode {
  /** Anatomy parts, in order; in container's entry, "text" places a container that is itself text. */
  children: readonly string[];
  /** horizontal (default), vertical, or stack (children on top of each other). */
  direction?: PropDrivenValue;
  /** Cross axis: start, center (default), end or stretch. */
  align?: PropDrivenValue;
  /** Main axis: start (default), center, end or space-between. */
  justify?: PropDrivenValue;
  /** hug (default) or fill: fills its parent along the parent's main axis. */
  width?: 'hug' | 'fill';
  /** A horizontal part's children wrap onto more rows, as flex-wrap: wrap in code (a card's footer). */
  wrap?: boolean;
  /**
   * The Figma slot property of a part that takes any number of the same component (a group's options),
   * named after the prop that takes them, `children`:
   * designers add, remove and reorder them there. It starts with the component's `count` instances.
   * On `container` it is a Figma-only frame that fills the variant (a menu, whose items code puts straight
   * into its root); plain parts and repeated parts in its children are sample content (a heading, a separator).
   * A slot on another part may hold only "text", the part's own text as sample content (a card's content).
   */
  slot?: string;
  /** One of `children` that takes the room left along the main axis (a menu item's label, so its marks sit at the end). */
  grow?: string;
}

export interface Contract {
  name: string;
  status: ContractStatus;
  deprecation?: Deprecation;
  description: string;
  /** Token collection key of the component's category, e.g. 'inputs'. */
  category: string;
  /** Named layers. These become Figma layer names; each is marked with data-part in the component. */
  anatomy: readonly string[];
  /**
   * Parts that are other components (building blocks), e.g. { label: 'FormLabel' }. Their tokens
   * live in that component's contract; in Figma they are nested instances. The object form also
   * says which variant the part is (see ComponentRef).
   */
  components?: Readonly<Record<string, string | ComponentRef>>;
  /** Plain parts that show a prop's content (a card's title), keyed by anatomy part: their toggle and content. */
  parts?: Readonly<Record<string, PartSpec>>;
  /**
   * Icons a part always draws, by semantic name from packages/icons/icons.json, e.g.
   * { icon: ['chevron-down'] }. Slots the user fills (a Button's leading icon) are not listed.
   */
  icons?: Readonly<Record<string, readonly string[]>>;
  /**
   * Icon slots the user can swap (an instance swap in Figma), keyed by anatomy part. The prop
   * takes a semantic icon name; `toggle` is set only for optional slots.
   */
  iconSlots?: Readonly<Record<string, IconSlotSpec>>;
  /**
   * The structure: each part that holds other parts, with its children and their layout. Parts no
   * entry lists are children of container, in anatomy order.
   */
  layout?: Readonly<Record<string, LayoutNode>>;
  props: Readonly<Record<string, VariantProp>>;
  /** Props that take the component's value: a Radio's `value`, the option a Radio Group starts with. */
  valueProps?: readonly ValuePropSpec[];
  /** Interaction states. 'default' first. In Figma they become the State property. */
  states: readonly string[];
  /** How state names appear inside token names, e.g. { hovered: 'hover' }. */
  stateTokenNames?: Readonly<Record<string, string>>;
  tokens: readonly TokenBinding[];
  a11y: {
    role: string;
    requires: readonly string[];
    keyboard: readonly string[];
  };
  rules: {
    do: readonly ContractRule[];
    dont: readonly ContractRule[];
  };
  figma: {
    componentSet: string;
    /** The property for hovered, pressed, focused…. The disabled state is a boolean of its own, isDisabled, as in code. */
    stateProperty: string;
    /** Combinations that keep the Light Colors mode in both themes (Total Recall: inverse). */
    lockLightMode?: Readonly<Record<string, readonly string[]>>;
    /** Sample text Figma shows in a text part, e.g. { title: 'Title' }; "container" for a container that is itself text. Default: the component's name. */
    text?: Readonly<Record<string, string>>;
    /**
     * Value props Figma draws as text, keyed by the prop: a field's value and placeholder share one part in code.
     * Each gets its own text layer, a text property named after the prop, and a show… boolean.
     */
    textProps?: Readonly<Record<string, TextPropSpec>>;
    /** What exists only in code, around the component, and isn't drawn in Figma: an anatomy part (a modal's scrim) or one binding, 'part.property' (container.margin). */
    codeOnly?: readonly string[];
    /** Parts the browser draws (a textarea's resize grip), keyed by anatomy part: a fixed vector, no tokens. */
    native?: Readonly<Record<string, NativePartSpec>>;
    /** Which of a part's icons Figma shows, when it depends on the props: { mark: { checked: { checked: 'check', indeterminate: 'remove' } } }. Default: the first. */
    icons?: Readonly<Record<string, PropDrivenValue>>;
  };
  storybook: {
    title: string;
  };
}

/** The value union of one variant prop of a contract: PropValue<typeof contract, 'size'>. */
export type PropValue<C extends Contract, K extends keyof C['props']> =
  C['props'][K]['values'][number];
