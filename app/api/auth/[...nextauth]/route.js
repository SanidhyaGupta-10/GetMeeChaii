
import NextAuth from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';
import mongoose from 'mongoose';
import User from '@/models/User';
import Payment from '@/models/Payment';
import connectDB from '@/db/Connectdb'; 

// Helper to connect to MongoDB only once
let isConnected = false;
async function dbConnect() {
  if (isConnected) return;
  await mongoose.connect("mongodb://localhost:27017/nextauth");
  isConnected = true;
}

const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (account.provider === 'github') {
        await dbConnect();
        // Use profile.email or user.email as fallback
        const userEmail = profile?.email || user?.email || email;
        if (!userEmail) return false;
        let currentUser = await User.findOne({ email: userEmail });
        if (!currentUser) {
          const newUser = new User({
            email: userEmail,
            username: userEmail.split("@")[0],
            name: profile?.name || userEmail.split("@")[0],
          });
        } 
        return true;
      }
    },
    async session({ session, user, token }) {
      const dbUser =  await User.findOne({ email: userEmail });
      console.log(dbUser);
      session.user.name = dbUser.username;
    return session;
},

  },
};

const handler = (req, res) => NextAuth(req, res, authOptions);
export { handler as GET, handler as POST };