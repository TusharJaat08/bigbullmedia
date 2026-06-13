import praw
from datetime import datetime
from typing import List, Dict

class RedditScraper:
    def __init__(self, client_id: str, client_secret: str, user_agent: str):
        self.reddit = praw.Reddit(
            client_id=client_id,
            client_secret=client_secret,
            user_agent=user_agent
        )

    def scrape_subreddit(self, subreddit_name: str, limit: int = 50) -> List[Dict]:
        """Scrape recent posts from a subreddit"""
        try:
            subreddit = self.reddit.subreddit(subreddit_name)
            posts = []

            for post in subreddit.new(limit=limit):
                if not post.stickied:  # Skip pinned posts
                    posts.append({
                        'title': post.title,
                        'author': post.author.name if post.author else '[deleted]',
                        'subreddit': post.subreddit.display_name,
                        'url': post.url,
                        'post_id': post.id,
                        'created_at': datetime.fromtimestamp(post.created_utc),
                        'score': post.score,
                        'num_comments': post.num_comments,
                        'selftext': post.selftext[:500] if post.selftext else ''
                    })

            return posts
        except Exception as e:
            print(f"Error scraping {subreddit_name}: {e}")
            return []

    def scrape_multiple(self, subreddits: List[str], limit: int = 30) -> List[Dict]:
        """Scrape multiple subreddits"""
        all_posts = []
        for sub in subreddits:
            posts = self.scrape_subreddit(sub, limit)
            all_posts.extend(posts)
        return all_posts
