import { createContext, useContext, type ReactNode } from 'react';
import { TagGroup as AriaTagGroup, TagList, type TagGroupProps as AriaTagGroupProps, type TagListProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './TagGroup.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText } from '../form-helper-text/FormHelperText.tsx';
import styles from './TagGroup.module.css';

export type TagGroupSize = PropValue<typeof contract, 'size'>;

/** What a Tag Group gives its Tags: the size, the remove button label and the "item" part name. */
export const TagGroupContext = createContext<{ size: TagGroupSize; removeLabel: string; itemProps: { 'data-part': string } } | null>(null);
export const useTagGroupContext = () => useContext(TagGroupContext);

const ITEM_PART = { 'data-part': 'item' } as const;

export interface TagGroupProps<T extends object> extends Omit<AriaTagGroupProps, 'className' | 'style' | 'children'> {
  size?: TagGroupSize;
  /** Visible label. Without one, give the group an aria-label. */
  label?: ReactNode;
  /** Helper text under the tags. */
  description?: ReactNode;
  /** Accessible name of each tag’s remove button (with onRemove); the tag’s text is added. */
  removeLabel?: string;
  /** Tags for a dynamic list; render each with `children` as a function. */
  items?: Iterable<T>;
  /** Tag elements, or a function that renders one per item. */
  children: TagListProps<T>['children'];
  /** Shown when there are no tags (e.g. after all were removed). */
  renderEmptyState?: TagListProps<T>['renderEmptyState'];
  className?: string;
}

// Selection is React Aria's selectionMode / selectedKeys; removal is onRemove(keys), which also
// shows a remove button on every tag.
export function TagGroup<T extends object>({
  size = contract.props.size.default,
  label,
  description,
  removeLabel = 'Remove',
  items,
  children,
  renderEmptyState,
  className,
  ...rest
}: TagGroupProps<T>) {
  return (
    <TagGroupContext.Provider value={{ size, removeLabel, itemProps: ITEM_PART }}>
      <AriaTagGroup {...rest} className={[styles.tagGroup, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
        {label != null && label !== '' && (
          <FormLabel size={size} data-part="label">
            {label}
          </FormLabel>
        )}
        <TagList items={items} renderEmptyState={renderEmptyState} className={styles.list} data-part="list">
          {children}
        </TagList>
        {description != null && <FormHelperText data-part="description">{description}</FormHelperText>}
      </AriaTagGroup>
    </TagGroupContext.Provider>
  );
}
