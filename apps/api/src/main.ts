import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import jwt from '@fastify/jwt';
import { z } from 'zod';

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });
await app.register(helmet);
await app.register(jwt, { secret: process.env.JWT_SECRET || 'dev-secret' });

const products: any[] = [];
const leads: any[] = [];

app.get('/api/health', async () => ({ ok: true, service: 'starconnect-api' }));
app.post('/api/auth/login', async (req, reply) => {
  const schema = z.object({ email: z.string().email(), password: z.string().min(6) });
  const body = schema.parse(req.body);
  const token = await reply.jwtSign({ sub: body.email, role: 'Admin' });
  return { token, refreshToken: 'mock-refresh-token' };
});
app.get('/api/products', async () => products);
app.post('/api/products', async (req) => { const p = { id: crypto.randomUUID(), ...(req.body as object) }; products.push(p); return p; });
app.get('/api/leads', async () => leads);
app.post('/api/leads', async (req) => { const l = { id: crypto.randomUUID(), stage: 'NOVO', ...(req.body as object) }; leads.push(l); return l; });
app.post('/api/webhooks/whatsapp', async (req) => ({ received: true, event: req.body }));
app.post('/api/ai/proposal-draft', async (req) => {
  const input = req.body as any;
  return { text: `Proposta preliminar para ${input?.name || 'cliente'}: kit recomendado + instalação.` , requiresHumanApproval: true };
});
app.post('/api/ai/content-draft', async (req) => ({ status: 'DRAFT', content: `Post: ${((req.body as any)?.topic)||'Starlink para áreas remotas'}` }));

app.listen({ port: 3001, host: '0.0.0.0' });
