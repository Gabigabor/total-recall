import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import {
  Cell as AriaCell,
  Collection,
  Column as AriaColumn,
  ColumnResizer,
  ResizableTableContainer,
  Row as AriaRow,
  Table as AriaTable,
  TableBody as AriaTableBody,
  TableHeader as AriaTableHeader,
  TableLoadMoreItem as AriaTableLoadMoreItem,
  useTableOptions,
  type CellProps as AriaCellProps,
  type ColumnProps as AriaColumnProps,
  type RowProps as AriaRowProps,
  type TableBodyProps as AriaTableBodyProps,
  type TableHeaderProps as AriaTableHeaderProps,
  type TableLoadMoreItemProps as AriaTableLoadMoreItemProps,
  type TableProps as AriaTableProps,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './Table.contract.json';
import { Checkbox } from '../checkbox/Checkbox.tsx';
import styles from './Table.module.css';

export type TableSize = PropValue<typeof contract, 'size'>;

const TableContext = createContext<{ size: TableSize; selectionWidth?: number }>({ size: contract.props.size.default });

const CELL_STYLE: Record<TableSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};
const HEADER_STYLE: Record<TableSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

export interface TableProps extends Omit<AriaTableProps, 'className' | 'style'> {
  /** Row height, cell padding and text size. */
  size?: TableSize;
  /** Tints every second row, for wide tables that are hard to follow across. */
  isStriped?: boolean;
  /** Column resizing: called with the new widths while and after a column is dragged. */
  onResize?: (widths: Map<string | number, number | string>) => void;
  onResizeEnd?: (widths: Map<string | number, number | string>) => void;
  className?: string;
}

/**
 * React Aria's Table with Total Recall's styles: sorting (sortDescriptor, onSortChange), selection
 * (selectionMode, selectedKeys, with a Checkbox column), row actions (onRowAction, Row href),
 * keyboard navigation, disabled rows (disabledKeys), column resizing (Column allowsResizing,
 * width, minWidth) and loading more (TableLoadMoreItem). The table sits in a scroll container.
 */
export function Table({ size = contract.props.size.default, isStriped = false, onResize, onResizeEnd, className, ...rest }: TableProps) {
  // The column layout needs the Checkbox column's width in px: it is one row height
  // (size/{size}/row-height), read from the token so no size is written here.
  const ref = useRef<HTMLDivElement>(null);
  const [selectionWidth, setSelectionWidth] = useState<number>();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const probe = document.createElement('div');
    probe.style.cssText = `position:absolute;visibility:hidden;width:var(--tr-data-${size}-row-height)`;
    el.appendChild(probe);
    setSelectionWidth(probe.getBoundingClientRect().width || undefined);
    probe.remove();
  }, [size]);
  return (
    <TableContext.Provider value={{ size, selectionWidth }}>
      <ResizableTableContainer ref={ref} onResize={onResize} onResizeEnd={onResizeEnd} className={cx(styles.container, className)} data-size={size} data-part="container">
        <AriaTable {...rest} className={styles.table} data-size={size} data-striped={isStriped || undefined} />
      </ResizableTableContainer>
    </TableContext.Provider>
  );
}

export interface TableHeaderProps<T extends object> extends Omit<AriaTableHeaderProps<T>, 'className' | 'style'> {
  className?: string;
}

/** The header row. With multiple selection it adds a select-all Checkbox column. */
export function TableHeader<T extends object>({ columns, children, className, ...rest }: TableHeaderProps<T>) {
  const { size, selectionWidth } = useContext(TableContext);
  const { selectionBehavior, selectionMode } = useTableOptions();
  return (
    <AriaTableHeader {...rest} className={cx(styles.header, className)} data-part="header">
      {selectionBehavior === 'toggle' && selectionMode !== 'none' && (
        <AriaColumn className={cx(styles.column, styles.selectionColumn)} width={selectionWidth} minWidth={selectionWidth} data-part="selection">
          {selectionMode === 'multiple' && <Checkbox slot="selection" size={size} data-part="checkbox" />}
        </AriaColumn>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaTableHeader>
  );
}

export interface ColumnProps extends Omit<AriaColumnProps, 'className' | 'style' | 'children'> {
  /** The header label. */
  children?: ReactNode;
  /** Shows a resizer at the end edge (inside a resizable table). */
  allowsResizing?: boolean;
  /** Accessible name of the resizer. */
  resizeLabel?: string;
  className?: string;
}

/** A header cell. allowsSorting shows the sort direction; allowsResizing adds a resizer. */
export function Column({ children, allowsResizing, resizeLabel = 'Resize column', className, ...rest }: ColumnProps) {
  const { size } = useContext(TableContext);
  return (
    <AriaColumn {...rest} className={cx(styles.column, HEADER_STYLE[size], className)} data-part="column">
      {({ allowsSorting, sortDirection }) => (
        <div className={styles.columnInner}>
          <span className={styles.columnLabel}>{children}</span>
          {/* Only the column the table is sorted by shows the direction (aria-sort says it too). */}
          {allowsSorting && sortDirection && (
            <span className={styles.sortIcon} data-part="sort-icon" data-direction={sortDirection} aria-hidden="true">
              <Icon name={sortDirection === 'descending' ? 'chevron-down' : 'chevron-up'} />
            </span>
          )}
          {allowsResizing && <ColumnResizer className={styles.resizer} aria-label={resizeLabel} data-part="resizer" />}
        </div>
      )}
    </AriaColumn>
  );
}

export interface TableBodyProps<T extends object> extends Omit<AriaTableBodyProps<T>, 'className' | 'style'> {
  className?: string;
}

/** The rows. renderEmptyState shows a message when there are none. */
export function TableBody<T extends object>({ renderEmptyState, className, ...rest }: TableBodyProps<T>) {
  const { size } = useContext(TableContext);
  return (
    <AriaTableBody
      {...rest}
      className={cx(styles.body, className)}
      data-part="body"
      renderEmptyState={
        renderEmptyState &&
        ((props) => (
          <div className={cx(styles.emptyState, CELL_STYLE[size])} data-part="empty-state">
            {renderEmptyState(props)}
          </div>
        ))
      }
    />
  );
}

export interface RowProps<T extends object> extends Omit<AriaRowProps<T>, 'className' | 'style'> {
  className?: string;
}

/** A row. With selection it starts with a Checkbox cell. */
export function Row<T extends object>({ id, columns, children, className, ...rest }: RowProps<T>) {
  const { size } = useContext(TableContext);
  const { selectionBehavior, selectionMode } = useTableOptions();
  return (
    <AriaRow id={id} {...rest} className={cx(styles.row, className)} data-part="row">
      {selectionBehavior === 'toggle' && selectionMode !== 'none' && (
        <AriaCell className={cx(styles.cell, styles.selectionCell)} data-part="selection">
          <Checkbox slot="selection" size={size} data-part="checkbox" />
        </AriaCell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  );
}

export interface CellProps extends Omit<AriaCellProps, 'className' | 'style'> {
  className?: string;
}

/** A cell. */
export function Cell({ className, ...rest }: CellProps) {
  const { size } = useContext(TableContext);
  return <AriaCell {...rest} className={cx(styles.cell, CELL_STYLE[size], className)} data-part="cell" />;
}

export interface TableLoadMoreItemProps extends Omit<AriaTableLoadMoreItemProps, 'className' | 'style' | 'children'> {
  /** Shown while more rows load. */
  children?: ReactNode;
  className?: string;
}

/** At the end of TableBody: calls onLoadMore when it scrolls into view, and shows a message while isLoading. */
export function TableLoadMoreItem({ children = 'Loading more…', className, ...rest }: TableLoadMoreItemProps) {
  const { size } = useContext(TableContext);
  return (
    <AriaTableLoadMoreItem {...rest} className={cx(styles.loader, CELL_STYLE[size], className)}>
      <LoaderMessage>{children}</LoaderMessage>
    </AriaTableLoadMoreItem>
  );
}

/**
 * The loader's message. React Aria gives the loader row aria-level, which only treegrid rows may
 * have; on a plain grid (this Table) screen readers and axe flag it, so it is removed there, and
 * again whenever React Aria sets it back. This runs here, inside the row, because React Aria
 * renders TableLoadMoreItem itself in a separate pass, before the real row exists.
 */
function LoaderMessage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const row = ref.current?.closest('[role="row"]');
    if (!row || !row.closest('[role="grid"]')) return;
    const strip = () => {
      if (row.hasAttribute('aria-level')) row.removeAttribute('aria-level');
    };
    strip();
    const observer = new MutationObserver(strip);
    observer.observe(row, { attributes: true, attributeFilter: ['aria-level'] });
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} data-part="loader">
      {children}
    </span>
  );
}
