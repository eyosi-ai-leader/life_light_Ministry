import Image from "next/image";
import Button from "@/components/ui/Button";
import CopyButton from "@/components/ui/CopyButton";
import "./NewsArticle.css";

export default function NewsArticle({ post }) {
  return (
    <main>
      <article className="post w" lang={post.lang}>
        {post.image && (
          <Image src={post.image} alt={post.title} width={902} height={1280} sizes="(max-width: 820px) 100vw, 480px" priority />
        )}
        <div className="stack" style={{ gap: 28 }}>
          <h1>{post.title}</h1>
          {post.body?.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {post.details && (
            <dl>
              {post.details.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>
                    <span>{d.value}</span>
                    {d.copy && <CopyButton text={d.copy} />}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {post.register && (
            <div>
              <Button href={post.register.href} variant="olive" target="_blank" rel="noopener noreferrer">
                {post.register.label}
              </Button>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}