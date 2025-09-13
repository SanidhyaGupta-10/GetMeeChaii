import mongoose, { model } from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  username: { type: String },
  profilepic: { type: String },
  coverpic: { type: String },
  emailVerified: { type: Date },
});

export default mongoose.models.User ||  model('User', userSchema);
// Compare this snippet from app/dashboard/page.js:
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");