import { supabase, Connection } from '../config/supabase';

export class ConnectionsService {
  static async createConnection(connectionData: Partial<Connection>) {
    try {
      const { data, error } = await supabase
        .from('connections')
        .insert([connectionData])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  static async getUserConnections(userId: string) {
    try {
      const { data, error } = await supabase
        .from('connections')
        .select(`
          *,
          skills (
            id,
            title,
            description,
            category,
            type
          ),
          requester:users!requester_id (
            id,
            name,
            image_url
          ),
          provider:users!provider_id (
            id,
            name,
            image_url
          )
        `)
        .or(`requester_id.eq.${userId},provider_id.eq.${userId}`)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  static async updateConnection(connectionId: string, status: string) {
    try {
      const { data, error } = await supabase
        .from('connections')
        .update({ status })
        .eq('id', connectionId)
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  static async createReview(reviewData: any) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert([reviewData])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  }

  static async getReviews(userId: string) {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          users (
            id,
            name,
            image_url
          )
        `)
        .eq('reviewer_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  }
}