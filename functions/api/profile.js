export async function onRequestGet({request,env}) {
 const id=new URL(request.url).searchParams.get('id');
 const allowed=(env.TEAM_IDS||'1581428534528843967').split(',').map(x=>x.trim());
 if(!id||!/^\d{17,20}$/.test(id)||!allowed.includes(id))return new Response('Not found',{status:404});
 if(!env.DISCORD_BOT_TOKEN)return new Response('Not configured',{status:503});
 const r=await fetch('https://discord.com/api/v10/users/'+id,{headers:{Authorization:'Bot '+env.DISCORD_BOT_TOKEN}});
 if(!r.ok)return new Response('Profile unavailable',{status:502});
 const u=await r.json();
 const asset=(kind,hash)=>hash?`https://cdn.discordapp.com/${kind}/${id}/${hash}.${hash.startsWith('a_')?'gif':'png'}?size=512`:null;
 return Response.json({username:u.username,global_name:u.global_name,avatar:asset('avatars',u.avatar)||`https://cdn.discordapp.com/embed/avatars/${Number((BigInt(id)>>22n)%6n)}.png`,banner:asset('banners',u.banner),accent_color:u.accent_color==null?null:'#'+u.accent_color.toString(16).padStart(6,'0')},{headers:{'Cache-Control':'public, max-age=300'}});
}
