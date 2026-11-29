import Link from "next/link";

type Props = { stops: string[] };

export default function TourRouteMap({ stops }: Props) {
  const route = stops.length > 1
    ? `https://www.google.com/maps/dir/${stops.map((stop) => encodeURIComponent(stop)).join("/")}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stops[0] || "India")}`;

  return (
    <div className="tour-route-map" aria-label={`Indicative route: ${stops.join(" to ")}`}>
      <div className="route-map-heading">
        <span className="route-map-pin" aria-hidden="true">↗</span>
        <div>
          <strong>{stops.length > 1 ? `${stops.length} route stops` : "Destination overview"}</strong>
          <small>Indicative journey sequence</small>
        </div>
      </div>
      <ol className="route-map-stops">
        {stops.map((stop, index) => (
          <li key={`${stop}-${index}`}>
            <span className="route-stop-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="route-stop-name">{stop}</span>
            {index < stops.length - 1 && <span className="route-stop-connector" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <Link className="route-map-open" href={route} target="_blank" rel="noreferrer">
        Open this route in Google Maps <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}
