import { useState } from "react";

// A partial edit still leaves fictional assumptions in the calculation and its export.
export function useExampleFields<Key extends string | number = number>(initial: readonly Key[] = []) {
  const [remaining, load] = useState(initial);
  function edit(field: Key) {
    load(keys => keys.includes(field) ? keys.filter(key => key !== field) : keys);
  }
  return { active: remaining.length > 0, load, edit };
}
