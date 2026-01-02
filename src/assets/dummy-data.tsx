import { UploadIcon, VideoIcon, ZapIcon } from "lucide-react";

export const featuresData = [
  {
    icon: <UploadIcon className="w-6 h-6" />,
    title: "Upload Your Content",
    desc: "Upload your video, image, or idea and let our system understand your content and audience.",
  },
  {
    icon: <ZapIcon className="w-6 h-6" />,
    title: "Instant Thumbnail Generation",
    desc: "Get eye-catching, high-click thumbnails generated in seconds using smart design and AI.",
  },
  {
    icon: <VideoIcon className="w-6 h-6" />,
    title: "Download & Boost Clicks",
    desc: "Download high-resolution thumbnails optimized for YouTube, Reels, and social platforms.",
  },
];

export const plansData = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    desc: "Try the thumbnail generator with basic features.",
    credits: "Limited",
    features: [
      "5 thumbnails per month",
      "Basic templates",
      "Standard text & colors",
      "720p export",
      "Watermark included",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    price: "$9",
    desc: "Perfect for YouTubers and content creators.",
    credits: "Monthly",
    features: [
      "Unlimited thumbnails",
      "Premium templates",
      "Custom fonts & colors",
      "1080p HD export",
      "No watermark",
      "Email support",
    ],
    popular: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$19",
    desc: "For teams, agencies, and serious creators.",
    credits: "Monthly",
    features: [
      "Everything in Creator",
      "AI-powered thumbnail suggestions",
      "Brand kits (fonts, colors, logos)",
      "Bulk thumbnail generation",
      "Priority support",
    ],
  },

];

export const faqData = [
  {
    question: "What does this AI YouTube Thumbnail Generator do?",
    answer:
      "It uses AI to generate high-quality, click-worthy YouTube thumbnails based on your title, content, and style preferences—in seconds.",
  },
  {
    question: "Who is this tool for?",
    answer:
      "This tool is built for YouTubers, creators, startups, brands, and marketing teams who want professional thumbnails without design skills.",
  },
  {
    question: "How long does it take to generate a thumbnail?",
    answer:
      "Most thumbnails are generated in under 10 seconds, depending on image complexity and selected styles.",
  },
  {
    question: "Do I need design experience to use it?",
    answer:
      "No. The generator is designed to be simple and beginner-friendly. Just enter your video details and let the AI handle the design.",
  },
  {
    question: "Can I customize the thumbnails?",
    answer:
      "Yes. You can adjust text, colors, fonts, layouts, and styles after generation to perfectly match your brand.",
  },
  {
    question: "Are the thumbnails optimized for YouTube?",
    answer:
      "Absolutely. All thumbnails are generated in YouTube-recommended dimensions and optimized for high click-through rates.",
  },
  {
    question: "Can I use the thumbnails commercially?",
    answer:
      "Yes. You can use all generated thumbnails for personal and commercial YouTube projects.",
  },
];

export const footerLinks = [
  {
    title: "Company",
    links: [
      { name: "Home", url: "#" },
      { name: "Services", url: "#" },
      { name: "Work", url: "#" },
      { name: "Contact", url: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", url: "#" },
      { name: "Terms of Service", url: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "Twitter", url: "https://x.com/XManish_" },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rajz-manish-900453382/",
      },
      { name: "GitHub", url: "https://github.com/strictlyManish" },
    ],
  },
];
