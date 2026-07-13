import { clerkMiddleware } from '@clerk/nextjs/server';

// Define public routes
const isPublicRoute = (path) => {
  return [
    "/sign-in(.*)", 
    "/sign-up(.*)", 
    "/"
  ].some(route => new RegExp(route).test(path));
};

export default clerkMiddleware({
  publicRoutes: isPublicRoute, // Pass the matcher for public routes
  ignoredRoutes: ["/api/webhooks/clerk"], // Optionally define ignored routes (like webhooks)
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
