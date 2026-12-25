import { getDb } from "@/db";
import type { Event } from "@/db/schema";

export const seedEvents = [
  {
    title: "1st Official IFA National Football Seminar",
    description:
      "A two-day flagship seminar for coaches, referees and club administrators covering modern football governance, sports science and grassroots development. In association with the Asian Football Development Council.",
    eventDate: "2027-01-15",
    endDate: "2027-01-16",
    venue: "Jawaharlal Nehru Stadium",
    city: "New Delhi",
    category: "Seminar",
    imageUrl: "/images/hero-2.jpg",
  },
  {
    title: "IFA National Club Championship 2027",
    description:
      "The premier national club competition organised by the Indian Football Authority. Regional qualifiers lead to a grand final weekend in the capital.",
    eventDate: "2027-02-10",
    endDate: "2027-02-21",
    venue: "Ambedkar Stadium",
    city: "New Delhi",
    category: "Tournament",
    imageUrl: "/images/hero-1.jpg",
  },
  {
    title: "IFA Youth League Trials — Under 17",
    description:
      "Open trials for the IFA Youth League. Budding footballers are assessed on fitness, ball control, tactical awareness and match temperament.",
    eventDate: "2027-03-05",
    endDate: null,
    venue: "Cooperage Football Ground",
    city: "Mumbai",
    category: "Trials",
    imageUrl: "/images/gallery-3.jpg",
  },
  {
    title: "IFA Coaching Certification Workshop",
    description:
      "A certification workshop for aspiring professional coaches focusing on modern training methodology, player welfare and video analysis.",
    eventDate: "2027-03-22",
    endDate: "2027-03-24",
    venue: "Salt Lake Stadium",
    city: "Kolkata",
    category: "Workshop",
    imageUrl: "/images/hero-3.jpg",
  },
  {
    title: "IFA Women's Football Development Conclave",
    description:
      "A national conclave dedicated to growing the women's game — from grassroots academies to the professional league structure.",
    eventDate: "2027-04-08",
    endDate: null,
    venue: "Kanteerava Stadium",
    city: "Bengaluru",
    category: "Conclave",
    imageUrl: "/images/gallery-1.jpg",
  },
];

let seeded = false;

/**
 * Ensures starter events and their current image paths are present.
 * Safe to call on every request — runs at most once per server process.
 */
export async function ensureSeedData() {
  if (seeded) return;
  const db = getDb();
  const collection = db.collection<Event>("events");
  const existing = await collection.findOne({}, { projection: { _id: 1 } });
  if (!existing) {
    await collection.insertMany(seedEvents.map((event) => ({ ...event, createdAt: new Date() })));
  } else {
    await collection.bulkWrite(
      seedEvents.map((event) => ({
        updateOne: {
          filter: { title: event.title },
          update: { $set: { imageUrl: event.imageUrl } },
        },
      })),
    );
  }

  seeded = true;
}