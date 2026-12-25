import type { ObjectId } from "mongodb";

export type Event = {
  _id?: ObjectId;
  id?: string;
  title: string;
  description: string;
  eventDate: string;
  endDate: string | null;
  venue: string;
  city: string;
  category: string;
  imageUrl: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ContactMessage = {
  _id?: ObjectId;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status?: "unread" | "read" | "resolved";
  createdAt: Date;
  updatedAt?: Date;
};

export type LicenseApplication = {
  _id?: ObjectId;
  fullName: string;
  address: string;
  gender: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  heightCm: string | null;
  idProofFile: string | null;
  photoFile: string | null;
  hivReportFile: string | null;
  hepatitisReportFile: string | null;
  hcvReportFile: string | null;
  agreed: boolean;
  status: "pending" | "reviewing" | "approved" | "rejected" | string;
  createdAt: Date;
  updatedAt?: Date;
};