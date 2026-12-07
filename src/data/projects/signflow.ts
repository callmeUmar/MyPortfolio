import type { Project } from './types';

const project: Project = {
  slug: 'signflow',
  name: 'SignFlow',
  blurb: 'A desktop app that turns supported ASL signs into spoken English, word by word or as full sentences. Built at HackPrinceton Fall ’26.',
  subtitle: 'Supported ASL signs turned into spoken English, built at HackPrinceton Fall ’26.',
  stack: ['Python', 'MediaPipe', 'FastAPI', 'Gemini', 'Kokoro-82M', 'Electron', 'React', 'TypeScript', 'WebSocket'],
  links: {
    github: 'https://github.com/hackprinceton-2026-team/signflow',
  },
  palette: ['#d3e7f7', '#c2dcf0', '#e6f2ee'],
  category: 'Project',
  published: '2026',
  sections: [
    {
      heading: 'Overview',
      paragraphs: [
        'SignFlow is a desktop app that turns American Sign Language signs into English text and speech in real time. You sign in front of a webcam, a recognition model picks out the signs it knows, and SignFlow speaks them aloud. We built it at HackPrinceton Fall ’26 as a team of three.',
      ],
      subsections: [
        {
          heading: 'Three ways to communicate',
          list: [
            'Words mode: each accepted sign is spoken right away with local text-to-speech, with no AI request in between.',
            'Sentence mode: SignFlow collects a run of signs and sends them to Gemini, which rewrites them as a natural English sentence that is then spoken.',
            'Review mode: the generated sentence appears as a draft you can edit, confirm or discard before anything is said.',
          ],
          closing: [
            'Around these sit a live camera preview with hand tracking, floating captions that stay above other windows, notes, and a history of confirmed messages.',
          ],
        },
      ],
    },
    {
      heading: 'Problem',
      body: 'Deaf people who use ASL still often have to type, or rely on another person, to talk with people who don’t sign. We wanted signing to feel as direct as speaking into a voice-to-text app, while keeping the signer in control of what actually gets said.',
    },
    {
      heading: 'Architecture',
      body: 'SignFlow is split into three parts that we built separately and then connected.',
      subsections: [
        {
          heading: 'Sign recognition (Python)',
          paragraphs: [
            'A Python process reads the webcam, tracks hands with MediaPipe, and runs my 116-sign keyword recognition model. Recognized signs go to the desktop app over a local WebSocket.',
          ],
        },
        {
          heading: 'Language and speech (FastAPI)',
          paragraphs: [
            'A FastAPI backend with Pydantic data contracts handles the app’s requests. In Sentence mode it sends the recognized signs to Gemini 3.8 Flash, which returns a natural English sentence. Speech comes from Kokoro-82M, a neural text-to-speech model that runs on the device, so no cloud speech service is involved.',
          ],
        },
        {
          heading: 'Desktop app (Electron)',
          paragraphs: [
            'The app is built with Electron, React, TypeScript and Vite. It shows the camera preview, the recognition controls, the three modes, floating captions, notes and history. The recognizer owns the camera and the app only displays its preview, so the two processes never compete for the device.',
          ],
        },
      ],
    },
    {
      heading: 'Challenges',
      subsections: [
        {
          heading: 'Recognizing signs is not understanding ASL',
          paragraphs: [
            'ASL is a full language with its own grammar and expressions, and spotting individual signs is only one part of it. Even at that level we had to handle confidence thresholds, repeated signs, sentence boundaries, and signs the model couldn’t recognize reliably.',
          ],
        },
        {
          heading: 'The camera on macOS',
          paragraphs: [
            'macOS offers a nearby iPhone as a camera, so we had to make sure the MacBook’s built-in camera was preferred, and that only the recognition process ever opened it.',
          ],
        },
        {
          heading: 'A sharper preview without slowing recognition',
          paragraphs: [
            'We wanted a clearer preview without costing the model or the speech any speed. Preview processing moved out of the main recognition loop, and frames that are already out of date are dropped.',
          ],
        },
        {
          heading: 'When Gemini is slow',
          paragraphs: [
            'Sentence mode can’t stall on a slow or failed request. We added a local fallback sentence, a warning when a response is slow, and a guard so a late Gemini reply is never spoken after the fallback already was.',
          ],
        },
      ],
    },
    {
      heading: 'Results',
      list: [
        'A working pipeline from webcam to recognized sign to English text to speech, running a real 116-sign recognition model.',
        'Three modes: immediate word-by-word speech, Gemini-written sentences, and a review step before anything is spoken.',
        'Local neural speech with Kokoro-82M, and an embedded camera preview that picks the MacBook camera automatically.',
        'Floating captions, notes and conversation history.',
        'Confidence filtering, duplicate prevention and fallbacks for unreliable AI responses.',
        'Unit and end-to-end tests covering the desktop app and its integrations.',
      ],
      closing: [
        'SignFlow is a prototype, not an interpreter. It knows 116 signs and doesn’t yet handle ASL grammar, facial expressions or open-ended conversation. Next we want to test it with people who use ASL, improve accuracy across different signers and environments, and grow the vocabulary.',
      ],
    },
  ],
};

export default project;
