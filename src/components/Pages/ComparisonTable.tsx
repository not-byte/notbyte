import type { ReactNode } from "react";
import { ExampleText } from "@/components/shared/ExampleLabel";
import styles from "./comparison.module.css";

type Props = {
  caption: string;
  columns: string[];
  rows: [string, ...ReactNode[]][];
  numeric?: boolean;
  rowControl?: (label: string, index: number) => ReactNode;
};

export function ComparisonTable({ caption, columns, rows, numeric = false, rowControl }: Props) {
  const descriptions = !numeric && !rowControl && columns.length === 3;
  return (
    <div className={styles.wrap} data-numeric={numeric} data-descriptions={descriptions}>
      <table>
        <caption><ExampleText text={caption} /></caption>
        <thead>
          <tr>{columns.map(label => <th key={label} scope="col">{label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([name, ...values], index) => (
            <tr key={name}>
              <th scope="row">{rowControl ? rowControl(name, index) : name}</th>
              {values.map((value, i) => (
                <td key={columns[i + 1]}>
                  {descriptions && <span aria-hidden className={styles.label}>{columns[i + 1]}</span>}
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
