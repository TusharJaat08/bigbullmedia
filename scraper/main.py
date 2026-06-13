import os
import schedule
import time
import asyncio
from dotenv import load_dotenv
from reddit import RedditScraper
from scorer import LeadScorer
from alerter import TelegramAlerter
from supabase import create_client

load_dotenv()

# Config
REDDIT_CLIENT_ID = os.getenv('REDDIT_CLIENT_ID')
REDDIT_CLIENT_SECRET = os.getenv('REDDIT_CLIENT_SECRET')
REDDIT_USER_AGENT = os.getenv('REDDIT_USER_AGENT', 'BigBullMedia Lead Scraper')

SUPABASE_URL = os.getenv('SUPABASE_URL')
SUPABASE_KEY = os.getenv('SUPABASE_KEY')

TELEGRAM_BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN')
TELEGRAM_CHAT_ID = os.getenv('TELEGRAM_CHAT_ID')

SUBREDDITS = [
    'entrepreneur', 'startups', 'smallbusiness', 'business',
    'marketing', 'socialmedia', 'digitalmarketing', 'freelance',
    'forhire', 'slavelabor', 'HireaWriter', 'BudgetBreakdown'
]

class BigBullScraper:
    def __init__(self):
        self.reddit = RedditScraper(REDDIT_CLIENT_ID, REDDIT_CLIENT_SECRET, REDDIT_USER_AGENT)
        self.scorer = LeadScorer()
        self.supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

        if TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID:
            self.alerter = TelegramAlerter(TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID)
        else:
            self.alerter = None

    def run_once(self):
        """Execute one scrape cycle"""
        print(f"[{time.strftime('%H:%M:%S')}] Starting scrape cycle...")

        try:
            # Scrape all subreddits
            posts = self.reddit.scrape_multiple(SUBREDDITS, limit=20)
            print(f"  ✓ Scraped {len(posts)} posts")

            # Score all posts
            self.scorer.score_posts(posts)
            quality_leads = self.scorer.filter_quality_leads(posts, min_score=6)
            print(f"  ✓ Found {len(quality_leads)} quality leads")

            # Save to Supabase
            for lead in quality_leads:
                try:
                    self.supabase.table('leads').insert({
                        'title': lead['title'],
                        'author': lead['author'],
                        'subreddit': lead['subreddit'],
                        'score': lead['lead_score'],
                        'post_id': lead['post_id'],
                        'url': lead['url'],
                        'created_at': lead['created_at'].isoformat()
                    }).execute()
                except Exception as e:
                    # Skip duplicates
                    if 'duplicate' not in str(e).lower():
                        print(f"  Error saving lead: {e}")

            print(f"  ✓ Saved {len(quality_leads)} leads to database")

            # Send Telegram alerts
            if self.alerter:
                high_priority = [p for p in quality_leads if p['lead_score'] >= 8]
                if high_priority:
                    sent = asyncio.run(self.alerter.send_alerts_batch(high_priority, threshold=7))
                    print(f"  ✓ Sent {sent} Telegram alerts")

        except Exception as e:
            print(f"  ✗ Error: {e}")

    def start_scheduler(self, interval_minutes: int = 30):
        """Start continuous scraping on a schedule"""
        schedule.every(interval_minutes).minutes.do(self.run_once)

        print(f"🚀 BigBull Media Scraper started!")
        print(f"   Scraping every {interval_minutes} minutes")
        print(f"   Target subreddits: {', '.join(SUBREDDITS[:3])}... and {len(SUBREDDITS)-3} more")
        print()

        while True:
            schedule.run_pending()
            time.sleep(10)

if __name__ == '__main__':
    scraper = BigBullScraper()

    # Run once immediately for testing
    print("🔍 Running initial scrape...\n")
    scraper.run_once()

    print("\n" + "="*50)
    print("To run continuously, use: python main.py --schedule")
    print("="*50 + "\n")

    # Check if --schedule flag is present
    import sys
    if '--schedule' in sys.argv:
        scraper.start_scheduler(interval_minutes=30)
