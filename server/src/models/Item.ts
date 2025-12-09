// models/Item.ts
import { Schema, model, InferSchemaType } from "mongoose";

// Schema defines the shape of an Item document in MongoDB
const itemSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
    // keep numeric timestamp to match the client shape
    createdAt: { type: Number, default: () => Date.now() }
  },
  {
    versionKey: false, // remove __v
    toJSON: {
      virtuals: true,
      // 👇 add a type for `ret` and use `_id` (no space!)
      transform(_doc, ret: any) {
        // expose `id` (string) instead of `_id`, to match the client model
        ret.id = ret._id.toString();
        delete ret._id;
        return ret;
      }
    }
  }
);

// Optional indexes (good for lists/sorting)
itemSchema.index({ createdAt: -1 });

export type ItemDoc = InferSchemaType<typeof itemSchema> & { id: string };
export const ItemModel = model("Item", itemSchema);
