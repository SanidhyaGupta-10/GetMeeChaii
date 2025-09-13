
import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const PaymentSchema = new Schema({
  email:     { type: String, required: true },
  name:      { type: String },
  username:  { type: String, required: true },
  profilepic:{ type: String },
  coverpic:  { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.models.Payment || model('Payment', PaymentSchema);
