import type { NewsPost } from '@/lib/menu';
import { Diamond } from './Ornaments';

// Roma's latest published notices, posted from the admin.
export default function NewsBar({ news }: { news: NewsPost[] }) {
  if (!news.length) return null;
  return (
    <aside className="news wrap" data-reveal aria-label="News from Uncle's">
      <span className="caps news-label">From the counter</span>
      <div className="news-list">
        {news.map((n) => (
          <div className="news-item" key={n.id}>
            <Diamond />
            <div>
              <div className="news-title">{n.title}</div>
              {n.body ? <p className="news-body">{n.body}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
