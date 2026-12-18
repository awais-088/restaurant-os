import mongoose, { Schema, Document, Model } from "mongoose";

export interface IMenuVariation {
  name: string;
  price: number;
  sortOrder: number;
}

export interface IMenuItem extends Document {
  name: string;
  slug: string;
  description?: string;

  category: mongoose.Types.ObjectId;

  // Base price retained for backward compatibility.
  price: number;

  // Optional serving sizes and their prices.
  variations: IMenuVariation[];

  image?: string;

  isAvailable: boolean;
  isFeatured: boolean;

  sortOrder: number;
}

const MenuVariationSchema = new Schema<IMenuVariation>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  },
);

const MenuItemSchema = new Schema<IMenuItem>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    description: {
      type: String,
      trim: true,
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "MenuCategory",
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    variations: {
      type: [MenuVariationSchema],
      default: [],
    },

    image: {
      type: String,
      trim: true,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const MenuItem: Model<IMenuItem> =
  mongoose.models.MenuItem ||
  mongoose.model<IMenuItem>("MenuItem", MenuItemSchema);

export default MenuItem;
