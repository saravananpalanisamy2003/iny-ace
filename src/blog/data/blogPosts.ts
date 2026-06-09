export interface BlogPost {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  href: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "How Small Businesses Can Compete with Big Brands Using Digital Marketing",
    description: "Learn how small businesses can compete with big brands using digital marketing. Discover practical strategies including SEO, social media marketing, content marketing, and paid advertising.",
    category: "Small Business",
    date: "June 09, 2026",
    readTime: "5 min read",
    author: "Inymart Expert",
    image: "src/assets/blog1.png",
    href: "/blog/small-business-digital-marketing",
  }
];
