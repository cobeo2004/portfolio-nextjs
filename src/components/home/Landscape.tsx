import Plane from "@/components/icons/Plane";

export default function Landscape({ scene }: {
  scene: "cottage" | "station" | "city" | "night";
}) {
  return (
    <div className={`landscape ${scene}`} aria-hidden="true">
      <div data-par="-6" />
      <span data-drift="-24"><Plane /></span>
    </div>
  );
}
