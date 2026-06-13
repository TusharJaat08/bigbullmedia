from telegram import Bot
from typing import Dict
import asyncio

class TelegramAlerter:
    def __init__(self, bot_token: str, chat_id: str):
        self.bot = Bot(token=bot_token)
        self.chat_id = chat_id

    async def send_alert(self, post: Dict, score: int) -> bool:
        """Send a Telegram alert for a high-quality lead"""
        try:
            message = self._format_message(post, score)
            await self.bot.send_message(
                chat_id=self.chat_id,
                text=message,
                parse_mode='HTML'
            )
            return True
        except Exception as e:
            print(f"Error sending Telegram alert: {e}")
            return False

    async def send_alerts_batch(self, posts: list, threshold: int = 7) -> int:
        """Send alerts for multiple high-scoring posts"""
        sent = 0
        for post in posts:
            if post.get('lead_score', 0) >= threshold:
                success = await self.send_alert(post, post['lead_score'])
                if success:
                    sent += 1
                await asyncio.sleep(0.5)  # Rate limit
        return sent

    @staticmethod
    def _format_message(post: Dict, score: int) -> str:
        """Format a post as a Telegram message"""
        return f"""
<b>🔥 High Intent Lead (Score: {score}/10)</b>

<b>Title:</b> {post['title']}

<b>Subreddit:</b> r/{post['subreddit']}
<b>Author:</b> u/{post['author']}
<b>Comments:</b> {post['num_comments']}

<b>Preview:</b> {post['selftext'][:100]}...

<a href="https://reddit.com{post['url']}">View on Reddit</a>
"""
