import type { CredentialsData } from '../types/portfolio';

/**
 * Verified certificates, competition participations, and Google Developer Program profile.
 * Original source images remain untouched inside C:\Users\niraj\Downloads\Portfolio\image\.
 */
export const CREDENTIALS_DATA: CredentialsData = {
  certificates: [
    {
      id: 'be10x-ai-tools',
      code: 'CERT // 01',
      title: 'AI Tools & Claude Workshop',
      issuer: 'be10x',
      date: 'December 20, 2026',
      recognition: 'Certificate of Completion',
      imagePath: '/assets/certificates/be10x-ai-tools-claude-workshop.webp',
      imageAspectRatio: '1600 / 1066',
      imageAvailable: true,
    },
    {
      id: 'google-make-it-happen',
      code: 'CERT // 02',
      title: 'My 2027: Make It Happen Night',
      issuer: 'Google Student Ambassador Program',
      date: 'December 14, 2026',
      recognition: 'Certificate of Participation',
      imagePath: '/assets/certificates/google-my-2027-make-it-happen.webp',
      imageAspectRatio: '1600 / 1154',
      imageAvailable: true,
    },
    {
      id: 'promptwars-abc-nmiet',
      code: 'CERT // 03',
      title: 'PromptWars x ABC NMIET',
      issuer: 'Google for Developers • ABC NMIET',
      date: '8 December 2026',
      recognition: 'Certificate of Appreciation',
      location: 'NMIET, Pune',
      description:
        'Appreciation for project submission, creativity and effort in developing a solution for a campus challenge.',
      imagePath: '/assets/certificates/promptwars-certificate.webp',
      imageAspectRatio: '1200 / 900',
      imageAvailable: true,
    },
  ],
  competitions: [
    {
      id: 'kalam-stream',
      title: 'Kalam Stream Innovation Competition',
      date: 'September 2026',
      recognition: 'Participation Certificate',
    },
    {
      id: 'nutan-hackathon',
      title: 'Nutan Hackathon',
      date: 'November 2026',
      recognition: 'Participation Certificate',
    },
  ],
  googleDeveloperProfileUrl:
    'https://me.developers.google.com/u/102879808590999849769',
  googleDeveloperNote:
    'Individual badge details cannot be fetched automatically from the private/authenticated profile URL. View verified badges and program participation directly on the Google Developer profile.',
};
