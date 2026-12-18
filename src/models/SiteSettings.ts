import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISiteSettings extends Document {
  key: string;

  defaultTitle: string;
  metaDescription: string;
  keywords: string;
  siteUrl: string;

  allowIndexing: boolean;
  maintenanceMode: boolean;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
      required: true,
    },

    defaultTitle: {
      type: String,
      trim: true,
      default: "MUSA Cafe & Restaurant | Layyah",
    },

    metaDescription: {
      type: String,
      trim: true,
      default:
        "Discover delicious Pakistani, BBQ, cafe and continental food at MUSA Cafe & Restaurant in Layyah.",
    },

    keywords: {
      type: String,
      trim: true,
      default: "MUSA Cafe, Restaurant in Layyah, BBQ, Pakistani Food",
    },

    siteUrl: {
      type: String,
      trim: true,
      default: "https://musa-cafe-layyah.vercel.app",
    },

    allowIndexing: {
      type: Boolean,
      default: true,
    },

    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

export default SiteSettings;
