import {
  handleNewsletterAvailability,
  handleNewsletterSubscription,
} from "@/lib/newsletter/handler";

export function GET() {
  return handleNewsletterAvailability();
}

export function POST(request: Request) {
  return handleNewsletterSubscription(request);
}
