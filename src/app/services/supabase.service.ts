import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      environment.supabase.url,
      environment.supabase.key
    );
  }

  getClient(): SupabaseClient {
    return this.supabase;
  }

  // Auth Methods
  async signUp(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
    });
    return { data, error };
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  }

  async signOut() {
    const { error } = await this.supabase.auth.signOut();
    return { error };
  }

  async getCurrentUser() {
    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  async getSession() {
    const { data: { session } } = await this.supabase.auth.getSession();
    return session;
  }

  // Database Methods - Users Table
  async createUserProfile(userId: string, username: string) {
    const { data, error } = await this.supabase
      .from('users')
      .insert([
        { 
          id: userId,
          username: username,
          created_at: new Date().toISOString()
        }
      ])
      .select()
      .single();
    return { data, error };
  }

  async getUserProfile(userId: string) {
    const { data, error } = await this.supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  }

  // Database Methods - Songs Table
  async getSongs() {
    const { data, error } = await this.supabase
      .from('songs')
      .select('*');
    return { data, error };
  }

  async getSongById(id: number) {
    const { data, error } = await this.supabase
      .from('songs')
      .select('*')
      .eq('id', id)
      .single();
    return { data, error };
  }

  // Database Methods - Favorites Table
  async addFavorite(userId: string, songId: number) {
    const { data, error } = await this.supabase
      .from('favorites')
      .insert([
        {
          user_id: userId,
          song_id: songId,
          created_at: new Date().toISOString()
        }
      ]);
    return { data, error };
  }

  async removeFavorite(userId: string, songId: number) {
    const { error } = await this.supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('song_id', songId);
    return { error };
  }

  async getUserFavorites(userId: string) {
    const { data, error } = await this.supabase
      .from('favorites')
      .select(`
        *,
        songs (*)
      `)
      .eq('user_id', userId);
    return { data, error };
  }

  async isFavorite(userId: string, songId: number) {
    const { data, error } = await this.supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .eq('song_id', songId)
      .single();
    return { data, error };
  }
}
