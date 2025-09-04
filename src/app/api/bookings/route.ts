import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { bookings } from '@/db/schema';
import { eq, like, and, or, desc } from 'drizzle-orm';

const VALID_SERVICE_TYPES = [
  "Luxury Bridal Makeup",
  "Editorial & Fashion Makeup", 
  "Personal Beauty Enhancement",
  "Event & Party Makeup",
  "Natural & Everyday Makeup"
];

const VALID_STATUSES = ["pending", "confirmed", "cancelled"];

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validateDate(date: string): boolean {
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) return false;
  const dateObj = new Date(date);
  return dateObj instanceof Date && !isNaN(dateObj.getTime()) && date === dateObj.toISOString().split('T')[0];
}

function validateTime(time: string): boolean {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single booking by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const booking = await db.select()
        .from(bookings)
        .where(eq(bookings.id, parseInt(id)))
        .limit(1);

      if (booking.length === 0) {
        return NextResponse.json({ 
          error: 'Booking not found',
          code: "BOOKING_NOT_FOUND" 
        }, { status: 404 });
      }

      return NextResponse.json(booking[0]);
    }

    // List bookings with pagination, search, and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const status = searchParams.get('status');

    let query = db.select().from(bookings);

    // Build where conditions
    const conditions = [];

    if (search) {
      conditions.push(
        or(
          like(bookings.name, `%${search}%`),
          like(bookings.email, `%${search}%`)
        )
      );
    }

    if (status && VALID_STATUSES.includes(status)) {
      conditions.push(eq(bookings.status, status));
    }

    if (conditions.length > 0) {
      query = query.where(conditions.length === 1 ? conditions[0] : and(...conditions));
    }

    const results = await query
      .orderBy(desc(bookings.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json(results);

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { 
      name, 
      email, 
      phone, 
      serviceType, 
      preferredDate, 
      preferredTime, 
      additionalNotes,
      status 
    } = requestBody;

    // Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ 
        error: "Name is required and must be at least 2 characters",
        code: "INVALID_NAME" 
      }, { status: 400 });
    }

    if (!email || typeof email !== 'string' || !validateEmail(email.trim().toLowerCase())) {
      return NextResponse.json({ 
        error: "Valid email is required",
        code: "INVALID_EMAIL" 
      }, { status: 400 });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
      return NextResponse.json({ 
        error: "Phone is required",
        code: "INVALID_PHONE" 
      }, { status: 400 });
    }

    if (!serviceType || !VALID_SERVICE_TYPES.includes(serviceType)) {
      return NextResponse.json({ 
        error: "Valid service type is required. Must be one of: " + VALID_SERVICE_TYPES.join(', '),
        code: "INVALID_SERVICE_TYPE" 
      }, { status: 400 });
    }

    if (!preferredDate || !validateDate(preferredDate)) {
      return NextResponse.json({ 
        error: "Valid preferred date is required in YYYY-MM-DD format",
        code: "INVALID_PREFERRED_DATE" 
      }, { status: 400 });
    }

    if (!preferredTime || !validateTime(preferredTime)) {
      return NextResponse.json({ 
        error: "Valid preferred time is required in HH:MM format",
        code: "INVALID_PREFERRED_TIME" 
      }, { status: 400 });
    }

    if (status && !VALID_STATUSES.includes(status)) {
      return NextResponse.json({ 
        error: "Status must be one of: " + VALID_STATUSES.join(', '),
        code: "INVALID_STATUS" 
      }, { status: 400 });
    }

    const newBooking = await db.insert(bookings)
      .values({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        serviceType,
        preferredDate,
        preferredTime,
        additionalNotes: additionalNotes?.trim() || null,
        status: status || 'pending',
        createdAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json(newBooking[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    const { 
      name, 
      email, 
      phone, 
      serviceType, 
      preferredDate, 
      preferredTime, 
      additionalNotes,
      status 
    } = requestBody;

    // Check if booking exists
    const existingBooking = await db.select()
      .from(bookings)
      .where(eq(bookings.id, parseInt(id)))
      .limit(1);

    if (existingBooking.length === 0) {
      return NextResponse.json({ 
        error: 'Booking not found',
        code: "BOOKING_NOT_FOUND" 
      }, { status: 404 });
    }

    // Prepare update object
    const updates: any = {
      createdAt: new Date().toISOString()
    };

    // Validate and add fields if provided
    if (name !== undefined) {
      if (!name || typeof name !== 'string' || name.trim().length < 2) {
        return NextResponse.json({ 
          error: "Name must be at least 2 characters",
          code: "INVALID_NAME" 
        }, { status: 400 });
      }
      updates.name = name.trim();
    }

    if (email !== undefined) {
      if (!email || typeof email !== 'string' || !validateEmail(email.trim().toLowerCase())) {
        return NextResponse.json({ 
          error: "Valid email is required",
          code: "INVALID_EMAIL" 
        }, { status: 400 });
      }
      updates.email = email.trim().toLowerCase();
    }

    if (phone !== undefined) {
      if (!phone || typeof phone !== 'string' || phone.trim().length === 0) {
        return NextResponse.json({ 
          error: "Phone is required",
          code: "INVALID_PHONE" 
        }, { status: 400 });
      }
      updates.phone = phone.trim();
    }

    if (serviceType !== undefined) {
      if (!VALID_SERVICE_TYPES.includes(serviceType)) {
        return NextResponse.json({ 
          error: "Valid service type is required. Must be one of: " + VALID_SERVICE_TYPES.join(', '),
          code: "INVALID_SERVICE_TYPE" 
        }, { status: 400 });
      }
      updates.serviceType = serviceType;
    }

    if (preferredDate !== undefined) {
      if (!validateDate(preferredDate)) {
        return NextResponse.json({ 
          error: "Valid preferred date is required in YYYY-MM-DD format",
          code: "INVALID_PREFERRED_DATE" 
        }, { status: 400 });
      }
      updates.preferredDate = preferredDate;
    }

    if (preferredTime !== undefined) {
      if (!validateTime(preferredTime)) {
        return NextResponse.json({ 
          error: "Valid preferred time is required in HH:MM format",
          code: "INVALID_PREFERRED_TIME" 
        }, { status: 400 });
      }
      updates.preferredTime = preferredTime;
    }

    if (additionalNotes !== undefined) {
      updates.additionalNotes = additionalNotes?.trim() || null;
    }

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return NextResponse.json({ 
          error: "Status must be one of: " + VALID_STATUSES.join(', '),
          code: "INVALID_STATUS" 
        }, { status: 400 });
      }
      updates.status = status;
    }

    const updated = await db.update(bookings)
      .set(updates)
      .where(eq(bookings.id, parseInt(id)))
      .returning();

    return NextResponse.json(updated[0]);

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const deleted = await db.delete(bookings)
      .where(eq(bookings.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ 
        error: 'Booking not found',
        code: "BOOKING_NOT_FOUND" 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      message: 'Booking deleted successfully',
      booking: deleted[0] 
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}