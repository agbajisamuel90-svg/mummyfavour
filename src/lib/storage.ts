import { supabase } from './supabase';

export const uploadFile = async (file: File): Promise<string> => {
  if (!supabase) throw new Error("Supabase is not configured.");

  // Get file extension safely
  const fileExt = file.name.split('.').pop();
  // Create a clean unique filename
  const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
  
  // Try to upload the file to Supabase storage
  const { data, error } = await supabase.storage
    .from('product-images')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) {
    console.error("Exact Supabase upload error:", error);
    throw error;
  }

  // Get the public URL for the uploaded file
  const { data: publicData } = supabase.storage
    .from('product-images')
    .getPublicUrl(data.path);

  return publicData.publicUrl;
};

export const deleteFile = async (fileUrl: string) => {
  if (!supabase) return;
  // Try to extract file path from URL
  const parts = fileUrl.split('/product-images/');
  if (parts.length === 2) {
    const path = parts[1];
    await supabase.storage.from('product-images').remove([path]);
  }
};
