import { supabase } from "../config/supabase";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env";

export const registerUser = async (email: string, password: string, role: "admin" | "user") => {
  const { data: existingUser, error: selectError } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (selectError && selectError.code !== "PGRST116") throw selectError;
  if (existingUser) throw new Error("User already exists");

  const password_hash = await bcrypt.hash(password, 10);

  const { data: user, error: insertError } = await supabase
    .from("users")
    .insert({ email, password_hash, role })
    .select("*")
    .single();

  if (insertError) throw insertError;

  const payload = { id: user.id, role: user.role };
// FIX 1: Cast the expiration value to 'any' or 'StringValue'
const options: SignOptions = { 
  expiresIn: JWT_EXPIRES_IN as any 
};

// FIX 2: Ensure JWT_SECRET is treated as a string (use ! if you're sure it exists)
const token = jwt.sign(payload, JWT_SECRET!, options);

  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error || !user) throw new Error("User not found");

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error("Invalid password");

  const payload = { id: user.id, role: user.role };
// FIX 1: Cast the expiration value to 'any' or 'StringValue'
const options: SignOptions = { 
  expiresIn: JWT_EXPIRES_IN as any 
};

// FIX 2: Ensure JWT_SECRET is treated as a string (use ! if you're sure it exists)
const token = jwt.sign(payload, JWT_SECRET!, options);

  return { user, token };
};
