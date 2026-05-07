export const TOTAL_ROOMS = 10;

export const HEATMAP_LEVELS = [
  {
    min: 0,
    max: 0,
    label: "Vacant",
    cell: "bg-ivory-300/50 text-forest-600/50 ring-ivory-400/30",
    bar: "bg-ivory-400/70",
    dot: "bg-ivory-400",
  },
  {
    min: 1,
    max: 2,
    label: "Light",
    cell: "bg-sage-100 text-forest-800 ring-sage-200/50",
    bar: "bg-sage-400",
    dot: "bg-sage-400",
  },
  {
    min: 3,
    max: 5,
    label: "Steady",
    cell: "bg-gold-100 text-forest-900 ring-gold-200/50",
    bar: "bg-gold-400",
    dot: "bg-gold-400",
  },
  {
    min: 6,
    max: 8,
    label: "Busy",
    cell: "bg-amber-100 text-amber-950 ring-amber-200/60",
    bar: "bg-amber-400",
    dot: "bg-amber-400",
  },
  {
    min: 9,
    max: 10,
    label: "Peak",
    cell: "bg-coral-100 text-coral-500 ring-coral-200/60",
    bar: "bg-coral-400",
    dot: "bg-coral-400",
  },
];

export function getHeatmapLevel(occupiedRooms) {
  return (
    HEATMAP_LEVELS.find(
      (level) => occupiedRooms >= level.min && occupiedRooms <= level.max,
    ) ?? HEATMAP_LEVELS[0]
  );
}
