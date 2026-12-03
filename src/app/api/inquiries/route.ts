import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import dbConnect from '@/lib/db';
import Inquiry from '@/lib/models/Inquiry';
import { authenticateRequest, authorizeRoles } from '@/lib/auth';

const createInquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your center, FPO, village, or organization name.')
    .max(160),
  stakeholderType: z.enum([
    'CSC / VLE Center Operator',
    'FPO / Farmer Cooperative',
    'AgriTech Partner',
    'Financial / Insurance Institution',
    'Farmer Assistance Request',
    'Institutional / Ecosystem Inquiry',
  ]),
  district: z
    .string()
    .trim()
    .min(2, 'Please specify your district or region.')
    .max(120)
    .default('Bharatpur, Rajasthan'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/, 'Please enter a valid 10-digit phone number.'),
  message: z.string().trim().max(2000).optional().default(''),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || 'Please check the required fields.' },
      { status: 400 }
    );
  }

  try {
    await dbConnect();
  } catch {
    return NextResponse.json(
      {
        error:
          'Online inquiry storage is temporarily unavailable. Please call +91 8619152422 to speak directly with our Bharatpur team.',
      },
      { status: 503 }
    );
  }

  try {
    const inquiryId = `DSQ-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const doc = await Inquiry.create({
      inquiryId,
      ...parsed.data,
      source: 'homepage_modal',
      status: 'new',
    });

    return NextResponse.json(
      {
        success: true,
        inquiryId: doc.inquiryId,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          'Could not save your inquiry right now. Please call +91 8619152422 to reach our team directly.',
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const user = authenticateRequest(req);
    if (!authorizeRoles(user, 'super_admin', 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const inquiries = await Inquiry.find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json(
      { error: 'Unable to fetch inquiries.' },
      { status: 500 }
    );
  }
}

