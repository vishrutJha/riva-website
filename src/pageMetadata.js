import { localAreaKeywords } from './localAreas.js';
import { SITE_ORIGIN } from './siteOrigin.js';
export { SITE_ORIGIN };
export const SITE_NAME = 'Riva Skin, Hair and Aesthetics';

export function createPageMetadata({title, description, path, type = 'website', image = '/og-riva-clinic-consultation.jpg', imageAlt = 'Riva Skin, Hair and Aesthetics — gold Riva branding with natural skin detail', keywords = []}) {
  return {
    title, description,
    alternates:{canonical:path},
    authors:[{name:SITE_NAME,url:'/'}], creator:SITE_NAME, publisher:SITE_NAME,
    keywords,
    robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
    openGraph:{type,title,description,url:path,locale:'en_IN',siteName:SITE_NAME,images:[{url:image,width:image === '/riva-doctor.jpg'?980:1200,height:image === '/riva-doctor.jpg'?980:630,alt:imageAlt}]},
    twitter:{card:'summary_large_image',title,description,images:[image]},
  };
}

export const primaryPageMetadata = {
  home: createPageMetadata({
    title:'Riva Skin, Hair & Aesthetics | Dr Priyanka | Hennur, Bangalore',
    description:'Riva Skin, Hair and Aesthetic Clinic in Hennur, Bangalore. Consult Dr Priyanka K for acne, pigmentation, hair fall, laser and personalised aesthetic care.',
    path:'/',
    keywords:['Riva Skin Hair and Aesthetics','Dr Priyanka Karagaiah','skin clinic Hennur Bangalore','dermatologist Hennur','hair clinic Bengaluru','skin rejuvenation','laser hair reduction','aesthetic dermatology',...localAreaKeywords('dermatologist'),...localAreaKeywords('skin and hair clinic')],
  }),
  doctor: createPageMetadata({
    title:'Dr Priyanka K | Dermatologist in Hennur, Bangalore | Riva',
    description:'Meet Dr Priyanka K, MD DVL, DNB and MRCP SCE Dermatology. Explore her qualifications, research and skin, hair and aesthetic care at Riva in Hennur, Bangalore.',
    path:'/dermatologist-in-bangalore',type:'profile',image:'/riva-doctor.jpg',imageAlt:'Dr Priyanka K, Founder and Chief Dermatologist at Riva Skin Clinic',
    keywords:['Dr Priyanka Karagaiah','Dr Priyanka K dermatologist','dermatologist Hennur Bangalore','female dermatologist Bengaluru','Riva Skin Clinic doctor',...localAreaKeywords('dermatologist')],
  }),
  visit: createPageMetadata({
    title:'Visit Riva Skin Clinic | Hennur, Bangalore | Hours & Directions',
    description:'Find Riva Skin, Hair and Aesthetics on Hennur Main Road, Bangalore. Check clinic hours, map and appointment details. Sunday closed. Call +91 72592 18282.',
    path:'/visit',keywords:['Riva Skin Clinic address','Riva Hennur Main Road','skin clinic near Kalyan Nagar','Riva clinic opening hours',...localAreaKeywords('skin clinic')],
  }),
  contact: createPageMetadata({
    title:'Contact Riva Skin Clinic | Enquiries & Appointments in Hennur',
    description:'Contact Riva Skin, Hair and Aesthetics in Hennur, Bangalore. Send a skin, hair or laser enquiry, chat on WhatsApp or call +91 72592 18282 to plan your visit.',
    path:'/contact',keywords:['contact Riva Skin Clinic','Riva clinic appointment','Riva Hennur phone','skin and hair treatment enquiries',...localAreaKeywords('skin clinic')],
  }),
  privacy: createPageMetadata({
    title:'Privacy Policy | Riva Skin Clinic',
    description:'Read how Riva Skin Clinic in Hennur, Bangalore handles website enquiries, patient-record confidentiality, website analytics and privacy requests, with contact information.',
    path:'/privacy-policy',keywords:['Riva privacy policy','website enquiries','privacy requests',...localAreaKeywords('skin clinic')],
  }),
};
