'use client';

import { supabase, isSupabaseConfigured } from './supabase';

// Mock user para demonstração quando Supabase não está configurado
const mockUser = {
  id: 'demo-user',
  email: 'demo@nutribari.com',
  user_metadata: {
    name: 'Usuário Demo'
  }
};

export async function signUp(email: string, password: string, name: string) {
  if (!isSupabaseConfigured()) {
    // Modo demo - simula sucesso
    return { user: { ...mockUser, email, user_metadata: { name } } };
  }

  const { data, error } = await supabase!.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
    },
  });

  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  if (!isSupabaseConfigured()) {
    // Modo demo - simula sucesso
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo-user', JSON.stringify(mockUser));
    }
    return { user: mockUser };
  }

  const { data, error } = await supabase!.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!isSupabaseConfigured()) {
    // Modo demo - limpa localStorage
    if (typeof window !== 'undefined') {
      localStorage.removeItem('demo-user');
    }
    return;
  }

  const { error } = await supabase!.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  if (!isSupabaseConfigured()) {
    // Modo demo - retorna usuário do localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('demo-user');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  const { data: { user } } = await supabase!.auth.getUser();
  return user;
}
