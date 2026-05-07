import { useCallback, useMemo, useState } from "react";
import { normalizeRange, startOfDay } from "../utils/dateUtils";

export function useDragSelection() {
  const [anchorDate, setAnchorDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selectedRange, setSelectedRange] = useState(null);

  const previewRange = useMemo(
    () => normalizeRange(anchorDate, hoverDate),
    [anchorDate, hoverDate],
  );
  const activeRange = previewRange || selectedRange;

  const startSelection = useCallback((date) => {
    const day = startOfDay(date);
    setAnchorDate(day);
    setHoverDate(day);
    setSelectedRange({ start: day, end: day });
  }, []);

  const updateSelection = useCallback(
    (date) => {
      if (!anchorDate) {
        return;
      }

      setHoverDate(startOfDay(date));
    },
    [anchorDate],
  );

  const endSelection = useCallback(() => {
    if (anchorDate && hoverDate) {
      setSelectedRange(normalizeRange(anchorDate, hoverDate));
    }

    setAnchorDate(null);
    setHoverDate(null);
  }, [anchorDate, hoverDate]);

  const clearSelection = useCallback(() => {
    setAnchorDate(null);
    setHoverDate(null);
    setSelectedRange(null);
  }, []);

  return {
    selectedRange,
    activeRange,
    isDragging: Boolean(anchorDate),
    startSelection,
    updateSelection,
    endSelection,
    clearSelection,
  };
}
