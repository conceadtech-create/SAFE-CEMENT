import { Request, Response, NextFunction } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';

export interface AuthUserRecord {
  id: number;
  uid: string;
  email: string;
  name: string | null;
  role: string;
}

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  dbUser?: AuthUserRecord;
}

function getConfiguredAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS || 'conceadtech@gmail.com';
  return new Set(
    raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );
}

export async function getOrCreateUser(uid: string, email: string, name?: string | null) {
  const normalizedEmail = email.trim().toLowerCase();
  const adminEmails = getConfiguredAdminEmails();
  const isConfiguredAdmin = adminEmails.has(normalizedEmail);

  try {
    const existing = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (existing.length > 0) {
      const current = existing[0];
      const nextRole = isConfiguredAdmin && current.role !== 'admin' ? 'admin' : current.role;
      if (nextRole !== current.role || (name && name !== current.name) || normalizedEmail !== current.email) {
        const updated = await db
          .update(users)
          .set({
            email: normalizedEmail,
            name: name ?? current.name,
            role: nextRole,
          })
          .where(eq(users.uid, uid))
          .returning();
        return updated[0];
      }
      return current;
    }

    const result = await db
      .insert(users)
      .values({
        uid,
        email: normalizedEmail,
        name: name || null,
        role: isConfiguredAdmin ? 'admin' : 'viewer',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: normalizedEmail,
          name: name || null,
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database user synchronization failed:', error);
    throw new Error('Authentication profile lookup failed.', { cause: error });
  }
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing authentication token' });
  }

  const token = authHeader.split('Bearer ')[1];
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = decodedToken;
    const email = decodedToken.email || '';
    if (!email) {
      return res.status(401).json({ error: 'Unauthorized: Email claim missing from token' });
    }
    req.dbUser = await getOrCreateUser(decodedToken.uid, email, decodedToken.name || null);
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired token' });
  }
};

export const requireStaff = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.dbUser) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (req.dbUser.role !== 'admin' && req.dbUser.role !== 'sales_manager') {
    return res.status(403).json({
      error: 'Forbidden: Staff or Administrator privileges are required to access this workspace.',
    });
  }
  next();
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.dbUser) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (req.dbUser.role !== 'admin') {
    return res.status(403).json({
      error: 'Forbidden: Administrator privileges are required for this operation.',
    });
  }
  next();
};
