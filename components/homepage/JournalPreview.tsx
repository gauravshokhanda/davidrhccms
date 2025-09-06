import Link from "next/link";
import { Calendar, User, ArrowRight } from "lucide-react";

type Post = {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
};

type JournalPreviewProps = {
  data: {
    sectionTitle: string;
    sectionSubtitle: string;
    posts: Post[];
    cta: { text: string; link: string };
    mobileCta: { text: string; link: string };
    newsletter: {
      title: string;
      description: string;
      placeholder: string;
      button: string;
    };
  };
};

export default function JournalPreview({ data }: JournalPreviewProps) {
  return (
    <section className="py-20 bg-light-green">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              {data.sectionTitle}
            </h2>
            <p className="text-xl text-gray-600">{data.sectionSubtitle}</p>
          </div>
          <Link
            href={data.cta.link}
            className="hidden lg:flex bg-royal-green text-white px-6 py-3 rounded-lg"
          >
            {data.cta.text}
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>

        {/* Posts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {data.posts.map((post, i) => (
            <article key={i} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between mb-4">
                <span className="text-sm bg-light-purple px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-sm">{post.readTime}</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
              <p className="text-gray-600 mb-6">{post.excerpt}</p>
              <div className="flex justify-between text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <User size={14} /> {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={14} /> {post.date}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="bg-white p-8 rounded-xl max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-4">
            {data.newsletter.title}
          </h3>
          <p className="text-gray-600 mb-6">{data.newsletter.description}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder={data.newsletter.placeholder}
              className="flex-1 px-4 py-3 border rounded-lg"
            />
            <button className="bg-royal-green text-white px-6 py-3 rounded-lg">
              {data.newsletter.button}
            </button>
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden mt-8 text-center">
          <Link
            href={data.mobileCta.link}
            className="bg-royal-green text-white px-6 py-3 rounded-lg inline-flex items-center"
          >
            {data.mobileCta.text}
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
