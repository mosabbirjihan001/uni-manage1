import { Layout } from "@/components/Layout";

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <Layout title={title}>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <div className="bg-muted rounded-full p-6 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-muted-foreground"
          >
            <path d="M12 2v4" />
            <path d="M12 18v4" />
            <path d="M4.93 4.93l2.83 2.83" />
            <path d="M16.24 16.24l2.83 2.83" />
            <path d="M2 12h4" />
            <path d="M18 12h4" />
            <path d="M4.93 19.07l2.83-2.83" />
            <path d="M16.24 7.76l2.83-2.83" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold tracking-tight mb-2">{title} Under Development</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          This page is currently being built. Please check back later or continue prompting to fill in this page contents.
        </p>
      </div>
    </Layout>
  );
}
