import { getSupabase } from '../lib/supabaseClient';
import { PutObjectCommand } from "@aws-sdk/client-s3";
import r2Client from "../lib/r2Client";

/**
 * DATABASE SCHEMA REQUIREMENTS:
 * 
 * 1. profiles table:
 *    - id: uuid (references auth.users.id)
 *    - is_admin: boolean (default false)
 * 
 * 2. tours table:
 *    - id: uuid (default gen_random_uuid())
 *    - title: text
 *    - description: text
 *    - location: text
 *    - date: timestamp with time zone
 *    - price: text
 *    - status: text (upcoming, ongoing, completed, cancelled)
 *    - image_url: text
 *    - whatsapp_number: text
 *    - call_number: text
 *    - created_at: timestamp with time zone
 *    - last_modified_by: uuid (references auth.users.id)
 * 
 * 3. testimonials table:
 *    - id: uuid (default gen_random_uuid())
 *    - name: text
 *    - content: text
 *    - rating: integer
 *    - location: text
 *    - status: text (pending, published)
 *    - created_at: timestamp with time zone
 *    - last_modified_by: uuid (references auth.users.id)
 */

// --- Auth APIs ---
export const adminLogin = async (email, password) => {
  const supabase = getSupabase();
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) throw authError;

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', authData.user.id)
    .single();

    console.log(profile, profileError);

  if (profileError || !profile.is_admin) {
    await supabase.auth.signOut();
    throw new Error("Access Denied: You are not an admin.");
  }

  return authData.user;
};

// --- Tour APIs ---
export const fetchAllTours = async () => {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('tours')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

export const createTour = async (tourData) => {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('tours')
    .insert([tourData])
    .select();

  if (error) throw error;
  return data[0];
};

export const updateTourStatus = async (tourId, newStatus) => {
  const supabase = getSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('tours')
    .update({ 
      status: newStatus, 
      last_modified_by: user?.id 
    })
    .eq('id', tourId);

  if (error) throw error;
  return data;
};

// --- Testimonial APIs ---
export const fetchAllTestimonials = async () => {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

export const submitTestimonial = async (testimonialData) => {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('testimonials')
    .insert([testimonialData])
    .select();

  if (error) throw error;
  return data[0];
};

export const updateTestimonialStatus = async (testimonialId, newStatus) => {
  const supabase = getSupabase();
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from('testimonials')
    .update({ 
      status: newStatus, 
      last_modified_by: user?.id 
    })
    .eq('id', testimonialId);

  if (error) throw error;
  return data;
};

// --- Public Content API ---
export const getPublicContent = async () => {
  const supabase = getSupabase();
  const tours = await supabase.from('tours').select('*').neq('status', 'completed');
  const pastTours = await supabase.from('tours').select('*').eq('status', 'completed');
  const testimonials = await supabase.from('testimonials').select('*').eq('status', 'published');

  return { 
    tours: tours.data || [], 
    pastTours: pastTours.data || [], 
    testimonials: testimonials.data || [] 
  };
};

// --- Storage APIs (R2) ---
export const uploadToR2 = async (file) => {
  const fileName = `${Date.now()}-${file.name.replace(/\s/g, "-")}`;
  const bucketName = import.meta.env.VITE_R2_BUCKET_NAME || "gotemple-assets";
  const publicUrl = import.meta.env.VITE_R2_PUBLIC_URL || "https://assets.gotemple.co.in";

  const uploadParams = {
    Bucket: bucketName,
    Key: fileName,
    Body: file,
    ContentType: file.type,
  };

  try {
    await r2Client.send(new PutObjectCommand(uploadParams));
    return `${publicUrl}/${fileName}`;
  } catch (err) {
    console.error("R2 Upload Error:", err);
    throw new Error("Failed to upload image.");
  }
};

export const uploadGallery = async (files) => {
  const uploadPromises = Array.from(files).map(file => uploadToR2(file));
  const urls = await Promise.all(uploadPromises);
  return urls;
};
