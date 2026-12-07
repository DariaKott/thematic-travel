import Image from "next/image";
import Link from "next/link";
import { venueHref, type Venue } from "@/content/venues";
import { ru } from "@/i18n/ru";
import { minimumGroupLabel, venueCount } from "./venueLabels";
import styles from "./VenueCard.module.css";

export function VenueCard({ venue }: { venue: Venue }) {
  const titleId = `venue-${venue.slug}-title`;
  const linkId = `venue-${venue.slug}-link`;
  const copy = ru.venueDetails;
  const { minimumGroupSize, roomCount } = venue.cardFacts ?? venue;
  const facts = [
    minimumGroupSize !== undefined ? minimumGroupLabel(minimumGroupSize) : venue.capacityLabel,
    roomCount !== undefined ? venueCount(roomCount, copy[venue.cardFacts?.roomType ?? "rooms"]) : undefined,
  ].filter(Boolean);

  const cardClass = venue.details && !venue.mainPhoto ? `${styles.card} ${styles.textCard}` : styles.card;
  const href = venue.details ? venueHref(venue.slug) : undefined;
  const heading = (
    <>
      {venue.mainPhoto ? (
        <div className={styles.photo}>
          <Image
            src={venue.mainPhoto.src}
            alt={venue.mainPhoto.alt}
            fill
            sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1264px) calc(50vw - 52px), 580px"
          />
        </div>
      ) : !href && <div className={styles.photo} aria-hidden="true" />}
      <h3 id={titleId}>{venue.title}</h3>
    </>
  );

  return (
    <article id={`venue-${venue.slug}`} className={cardClass} aria-labelledby={titleId}>
      {href ? (
        <Link href={href} className={styles.headingLink} aria-labelledby={titleId}>
          {heading}
        </Link>
      ) : heading}
      {venue.location && <p className={styles.location}>{venue.location}</p>}
      {facts.length > 0 && <p className={styles.capacity}>{facts.join(" · ")}</p>}
      <p className={styles.description}>{venue.cardDescription}</p>
      {href && (
        <Link id={linkId} href={href} className={styles.more} aria-labelledby={`${linkId} ${titleId}`}>
          {copy.more}
        </Link>
      )}
    </article>
  );
}
