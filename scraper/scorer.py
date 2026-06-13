import re
from typing import Dict

class LeadScorer:
    # Keywords that indicate high-intent leads
    INTENT_KEYWORDS = {
        'need': 3, 'want': 2, 'looking for': 4, 'hiring': 5, 'budget': 4,
        'help': 2, 'urgent': 3, 'asap': 3, 'paid': 3, 'invest': 4,
        'service': 2, 'marketing': 3, 'agency': 3, 'freelance': 2,
        'content': 2, 'social media': 3, 'growth': 2, 'launch': 3
    }

    NEGATIVE_KEYWORDS = {
        'free': -2, 'tutorial': -2, 'how to': -1, 'question': -1,
        'joke': -3, 'meme': -3, 'discussion': -1, 'help me understand': -1
    }

    def score_post(self, post: Dict) -> int:
        """Score a post on a scale of 1-10"""
        score = 5  # Base score

        title_lower = post['title'].lower()
        selftext_lower = post['selftext'].lower()
        full_text = title_lower + ' ' + selftext_lower

        # Check for intent keywords
        for keyword, points in self.INTENT_KEYWORDS.items():
            if keyword in full_text:
                score += points

        # Check for negative keywords
        for keyword, points in self.NEGATIVE_KEYWORDS.items():
            if keyword in full_text:
                score += points  # points is negative

        # Budget/price indicators (strong signal)
        if re.search(r'\$\d+|budget|payment|rate', full_text):
            score += 2

        # Check for contact info (phone, email suggests serious inquiry)
        if re.search(r'\b\d{3}[-.]?\d{3}[-.]?\d{4}\b|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', full_text):
            score += 1

        # Engagement signals
        if post['num_comments'] > 5:
            score += 1
        if post['score'] > 10:
            score += 1

        # Clamp to 1-10
        return max(1, min(10, score))

    def score_posts(self, posts: list) -> list:
        """Score multiple posts"""
        for post in posts:
            post['lead_score'] = self.score_post(post)
        return posts

    def filter_quality_leads(self, posts: list, min_score: int = 6) -> list:
        """Filter posts that meet minimum quality threshold"""
        return [p for p in posts if p.get('lead_score', 0) >= min_score]
