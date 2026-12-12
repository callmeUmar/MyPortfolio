import type { Project } from './types';

const project: Project = {
  slug: 'youtube-aggregator',
  name: 'YouTube Aggregator',
  blurb: 'Compares how a YouTube channel’s audience felt across two date ranges, with every number linked to the comments behind it.',
  subtitle: 'Comment insights for YouTube channels: what changed in how the audience feels, and why.',
  stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'RoBERTa', 'React', 'TypeScript', 'Vite', 'Docker'],
  links: {
    github: 'https://github.com/callmeUmar/YoutubeAggregation',
    live: 'https://callmeumar.github.io/YoutubeAggregation/',
  },
  palette: ['#f4d6d6', '#ead9cf', '#f7e9e2'],
  category: 'Project',
  published: '2026',
  sections: [
    {
      heading: 'Overview',
      paragraphs: [
        'Enter a YouTube channel and two date periods, and Aggregator reads the comments on the videos released in each period through the official YouTube Data API. It labels each comment’s mood with a sentiment model and shows what changed: how many comments loved the videos or weren’t a fan, likes per comment, mood week by week, the most notable changes, and the words people mention most.',
        'No generative AI is involved. Every figure is a count of labeled comments, and clicking any number opens the real comments behind it. I built it with a team of four, mentored by a senior developer at Google.',
      ],
      subsections: [
        {
          heading: 'How it works',
          list: [
            'Channel: enter an @handle, a channel URL or a channel ID.',
            'Two periods: pick the ranges to compare, for example last summer and the months since.',
            'Videos: see the newest 50 videos in each period, and untick any you want to leave out.',
            'Analysis: the backend fetches the comments, labels their mood and finds the keywords, with live progress.',
            'Results: a one-line headline, figure tiles, the mood trend, overall mood per period, notable changes with a real quote, and keywords coloured by mood.',
          ],
        },
      ],
    },
    {
      heading: 'Problem',
      body: 'Creators and analysts can see views and likes, but not how the audience’s mood shifted after a change in format, schedule or topic. Reading thousands of comments by hand doesn’t scale, and AI summaries can’t be checked. We wanted numbers you can trust because you can open the comments behind every one of them.',
    },
    {
      heading: 'Architecture',
      body: 'The repository has three parts: a FastAPI and SQLAlchemy backend, an analysis module for sentiment and keywords, and a React dashboard that talks to the backend over HTTP. Docker Compose runs the whole stack.',
      subsections: [
        {
          heading: 'Data collection',
          paragraphs: [
            'Only the official YouTube Data API is used; nothing is scraped. The backend lists a channel’s uploads, takes the newest 50 videos per period, and pages through each video’s comment threads and replies. Data is committed page by page, so anything fetched before a failure is kept, and videos with comments disabled are skipped and reported instead of failing the request.',
          ],
        },
        {
          heading: 'Analysis',
          paragraphs: [
            'Comments are cleaned (URLs, timestamps and HTML removed, mentions anonymized) and labeled as praise, neutral or criticism by a RoBERTa sentiment model running on CPU. Labels are stored per model version, so a comment is never sent to the model twice. Keywords are the most-mentioned words and two-word phrases, and a single “mentions” rule is used both to count them and to list the comments behind them, so a count on the dashboard always equals the number of comments you can open.',
          ],
        },
        {
          heading: 'Jobs and storage',
          paragraphs: [
            'An analysis runs as a background job (fetch, label, keywords, aggregate) and reports live progress to the dashboard. Data lives in SQLite with Alembic migrations, and the same schema runs on Postgres.',
          ],
        },
      ],
    },
    {
      heading: 'Challenges',
      subsections: [
        {
          heading: 'Staying inside the API quota',
          paragraphs: [
            'A YouTube API key gets 10,000 units a day. The app only uses list calls (1 unit each) and never search (100 units), caches channels and comments for 24 hours, and refreshes incrementally, stopping at the first comment thread it already has. A quota meter records units before each call and stops calling YouTube at a soft limit, finishing from stored data and marking the result “Partial data”.',
          ],
        },
        {
          heading: 'Testing without the live API',
          paragraphs: [
            'Tests never touch YouTube: network access is blocked, and a fake client serves recorded API responses and logs every call, so tests can check exactly which requests were made. The sentiment model is replaced by a fake labeler, so CI runs without the ML stack.',
          ],
        },
      ],
    },
    {
      heading: 'Results',
      list: [
        'One analysis of 58 videos and 22,569 comments used about 500 of the 10,000 daily API units, and running it again cost 0.',
        'Labeling runs at about 16 comments per second on a laptop CPU, with no GPU needed.',
        'CI runs the backend tests, linting and frontend checks on every pull request.',
        'A live demo of the dashboard runs on sample data generated in the browser.',
      ],
      closing: [
        'It’s a prototype: everything works end to end against the live API, but the API has no authentication or rate limiting yet, so it’s meant to run locally.',
      ],
    },
  ],
};

export default project;
