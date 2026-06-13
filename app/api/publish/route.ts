import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { slug, components, settings } = await req.json();

    const { data: existing } = await supabase
        .from('user_sites')
        .select('id')
        .eq('site_slug', slug)
        .single();

    if (existing) {
        await supabase.from('user_sites')
            .update({ components, settings, updated_at: new Date() })
            .eq('id', existing.id);
    } else {
        await supabase.from('user_sites')
            .insert([{ site_slug: slug, components, settings }]);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}