'use server';

import { headers, cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

// Types for form submissions
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export interface NewsletterFormData {
  email: string;
}

export interface ContactFormResult {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

// Helper function to validate email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Helper function to sanitize input
function sanitizeInput(input: string): string {
  return input.trim().replaceAll(/[<>]/g, '');
}

// Server action for contact form submission
export async function submitContactForm(
  prevState: ContactFormResult | null,
  formData: FormData
): Promise<ContactFormResult> {
  // Get headers and cookies for security and tracking
  const headersList = await headers();
  const cookieStore = await cookies();
  
  const userAgent = headersList.get('user-agent') || 'unknown';
  const referer = headersList.get('referer') || 'direct';
  
  // Get form data
  const firstName = sanitizeInput(formData.get('firstName') as string);
  const lastName = sanitizeInput(formData.get('lastName') as string);
  const email = sanitizeInput(formData.get('email') as string);
  const subject = sanitizeInput(formData.get('subject') as string);
  const message = sanitizeInput(formData.get('message') as string);

  // Validation
  const errors: Record<string, string> = {};

  if (!firstName || firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  }

  if (!lastName || lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  }

  if (!email || !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!subject || subject.length < 5) {
    errors.subject = 'Subject must be at least 5 characters';
  }

  if (!message || message.length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: 'Please fix the errors below',
      errors,
    };
  }

  // Rate limiting check using cookies
  const lastSubmission = cookieStore.get('last_contact_submission');
  const now = Date.now();
  
  if (lastSubmission) {
    const lastTime = Number.parseInt(lastSubmission.value);
    const timeDiff = now - lastTime;
    const minWaitTime = 60000; // 1 minute
    
    if (timeDiff < minWaitTime) {
      return {
        success: false,
        message: 'Please wait a minute before submitting another message',
      };
    }
  }

  try {
    // In a real application, you would:
    // 1. Send email via service (SendGrid, AWS SES, etc.)
    // 2. Save to database
    // 3. Send notification to team
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Log the submission (in production, use proper logging service)
    console.log('Contact form submission:', {
      firstName,
      lastName,
      email,
      subject,
      message: message.substring(0, 50) + '...',
      userAgent,
      referer,
      timestamp: new Date().toISOString(),
    });

    // Set cookie to prevent spam
    cookieStore.set('last_contact_submission', now.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60, // 1 minute
    });

    // Set success cookie for thank you page
    cookieStore.set('contact_submitted', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 300, // 5 minutes
    });

    // Revalidate the contact page
    revalidatePath('/contact');

    return {
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
    };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again later.',
    };
  }
}

// Server action for newsletter subscription
export async function subscribeNewsletter(
  prevState: ContactFormResult | null,
  formData: FormData
): Promise<ContactFormResult> {
  const headersList = await headers();
  const cookieStore = await cookies();
  
  const email = sanitizeInput(formData.get('email') as string);

  // Validation
  if (!email || !isValidEmail(email)) {
    return {
      success: false,
      message: 'Please enter a valid email address',
    };
  }

  // Check if already subscribed
  const existingSubscription = cookieStore.get('newsletter_subscribed');
  if (existingSubscription?.value === email) {
    return {
      success: false,
      message: 'This email is already subscribed to our newsletter',
    };
  }

  try {
    // In a real application, you would:
    // 1. Add to email marketing service (Mailchimp, ConvertKit, etc.)
    // 2. Save to database
    // 3. Send confirmation email
    
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('Newsletter subscription:', {
      email,
      userAgent: headersList.get('user-agent'),
      timestamp: new Date().toISOString(),
    });

    // Set subscription cookie
    cookieStore.set('newsletter_subscribed', email, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 31536000, // 1 year
    });

    return {
      success: true,
      message: 'Successfully subscribed! Check your email for confirmation.',
    };
  } catch (error) {
    console.error('Error subscribing to newsletter:', error);
    return {
      success: false,
      message: 'An error occurred. Please try again later.',
    };
  }
}

// Server action for blog search with headers and cookies
export async function searchBlogPosts(query: string) {
  const headersList = await headers();
  const cookieStore = await cookies();
  
  // Track search history in cookies
  const searchHistory = cookieStore.get('search_history')?.value || '[]';
  const history = JSON.parse(searchHistory);
  
  if (!history.includes(query)) {
    history.push(query);
    // Keep only last 10 searches
    const newHistory = history.slice(-10);
    cookieStore.set('search_history', JSON.stringify(newHistory), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 2592000, // 30 days
    });
  }

  // In a real app, this would query a database or search service
  console.log('Blog search:', {
    query,
    userAgent: headersList.get('user-agent'),
    timestamp: new Date().toISOString(),
  });

  return {
    success: true,
    query,
    results: [],
  };
}