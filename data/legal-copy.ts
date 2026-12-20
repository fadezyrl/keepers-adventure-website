// Public website legal copy. Used when the CMS document is missing or still the
// demo-1.0 placeholder. Privacy text mirrors the admin portal policy (5 December 2026).

export interface LegalFallback {
  title: string;
  updated: string | null;
  content: string;
}

export const PRIVACY_FALLBACK: LegalFallback = {
  title: "Privacy Policy",
  updated: "5 December 2026",
  content: `## Overview

Keepers Adventures 4x4 respects member privacy. This policy explains what information we collect in the Keepers Adventures mobile app, why we use it, and the choices available to you.

## Information we collect

We may collect account details (name, email, phone), profile and vehicle information you provide, expedition registrations, emergency contacts, notification preferences, and basic app settings such as display mode. When you use trip chat we process message content and media you send (photos, video, voice). Device tokens are used to deliver push notifications. Camera and microphone access are requested only for capture features (profile/vehicle photos, trip media, chat attachments, voice messages). When you choose an existing photo or video, the system photo picker is used so the app does not need broad access to your media library. Calendar access is requested only to add trip dates.

## How information is used

We use your data to authenticate membership, manage trip registrations, operate group and private trip chats, send trip and club notifications, show the members directory according to your privacy settings, and improve expedition safety and club operations.

## Sharing

We do not sell your personal information. Data may be processed by service providers that host our backend, database, file storage, and push notification delivery, solely to operate the app. Other members may see profile information you choose to share in the directory and messages you send in trips you join.

## Retention

We retain account and trip records while your membership is active and as needed for club operations, safety, and legal obligations. Chat and media are retained as part of trip communications unless removed under club moderation rules or account deletion.

## Your choices

You may update profile details, notification preferences, and privacy controls in the app Settings. You may delete your account from Settings, Delete Account in the mobile app. For other privacy requests email hello@keepersadventures.ae.

## Children

Keepers Adventures is intended for approved adult club members. We do not knowingly collect personal information from children.

## Contact

Questions about this policy: hello@keepersadventures.ae. App support: support@keepers.ae.
`,
};

export const TERMS_FALLBACK: LegalFallback = {
  title: "Terms & Conditions",
  updated: "13 November 2026",
  content: `## Overview

These Terms & Conditions govern membership and participation in Keepers Adventures 4x4 expeditions, events, workshops and related club services. By creating an account or joining an adventure you agree to follow these terms and all published club protocols.

## Membership

Membership is subject to approval, vehicle readiness and conduct standards. Keepers may suspend or revoke access for unsafe driving, repeated no-shows, harassment or breach of convoy rules. Your membership level determines which adventures you may register for.

## Participation and cancellation

Adventure registration takes place in the Keepers App and is binding once confirmed. Cancel at least 24 hours before departure unless an emergency applies. Participants must arrive on time with required recovery gear, water and a roadworthy 4x4. Guides may refuse departure if safety standards are not met.

## Liability and conduct

Off-road activity carries inherent risk. Members participate voluntarily and are responsible for their vehicle, passengers and personal equipment. Reckless driving, littering and unauthorized drone use are prohibited. Contact hello@keepersadventures.ae for membership or legal questions.
`,
};
