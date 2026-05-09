const { createApp } = Vue;

const audioSources = (baseName) => [
  { src: `assets/audio/${baseName}.mp3`, type: 'audio/mpeg' },
];

createApp({
  data() {
    return {
      navItems: [
        { id: 'intro', label: 'Introduction' },
        { id: 'issues', label: 'Issues' },
        { id: 'stakeholders', label: 'Stakeholders' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'challenge', label: 'Challenge' },
        { id: 'discussion', label: 'Discussion' },
      ],
      issues: [
        {
          number: '1',
          title: 'Copyright and Consent',
          body:
            'Many AI music systems learn from large collections of songs. If copyrighted songs are used without permission, artists lose control over how their work supports commercial AI products.',
          example:
            'A model trained on an artist\'s catalog could generate music that competes with that artist without credit or payment.',
        },
        {
          number: '2',
          title: 'Voice and Identity Imitation',
          body:
            'AI can copy the sound of a real singer\'s voice or style. A fake song can damage reputation and make audiences unsure what is authentic.',
          example:
            'A synthetic vocal track could make listeners believe an artist approved lyrics they never performed.',
        },
        {
          number: '3',
          title: 'Ownership',
          body:
            'It is unclear who should own a song made with AI: the user, the company, the model owner, or the artists whose work shaped the system.',
          example:
            'A prompt writer may create the final output, but the model may depend on thousands of hidden human contributions.',
        },
        {
          number: '4',
          title: 'Economic Fairness',
          body:
            'AI music can lower production costs, but it may also reduce paid opportunities for musicians, producers, composers, engineers, and other workers.',
          example:
            'A company might choose a cheap AI track instead of hiring an independent composer for a video or game.',
        },
        {
          number: '5',
          title: 'Transparency',
          body:
            'Listeners deserve to know whether a song is human-made, AI-generated, or a mix of both so they can make informed choices.',
          example:
            'A clear AI label helps listeners understand what they are hearing before they share, stream, or support it.',
        },
        {
          number: '6',
          title: 'Environmental Impact',
          body:
            'Generative AI systems require computing power for training, storage, and repeated use, which can increase energy use and data-center demand.',
          example:
            'Large-scale generation can create environmental costs even when each individual song feels small.',
        },
      ],
      activeStakeholder: 0,
      stakeholders: [
        {
          name: 'Human musicians and songwriters',
          gain: 'They may use AI to brainstorm melodies, test lyrics, or create drafts faster.',
          risk: 'Their songs and styles may be used without permission, payment, or recognition.',
          consideration:
            'They need consent, payment, attribution, and a way to protect their voices and creative identity.',
        },
        {
          name: 'Independent and emerging artists',
          gain: 'They may get affordable tools for production, demos, and online content.',
          risk: 'They have less money and legal support to fight imitation or unfair competition.',
          consideration:
            'Rules should protect small artists, not only famous performers with large legal teams.',
        },
        {
          name: 'Producers, composers, and engineers',
          gain: 'AI tools may speed up editing, mixing, and early creative drafts.',
          risk: 'Companies may replace paid behind-the-scenes work with cheaper automated tools.',
          consideration:
            'The economic impact should include the whole music workforce, not only vocal artists.',
        },
        {
          name: 'AI companies and developers',
          gain: 'They can build powerful creative tools and new business models.',
          risk: 'They may face public distrust, lawsuits, and harm if they ignore consent or misuse.',
          consideration:
            'They should use ethical training data, explain rules clearly, and prevent voice impersonation.',
        },
        {
          name: 'Streaming and social platforms',
          gain: 'They can host new kinds of creative content and serve user demand.',
          risk: 'They can spread misleading or infringing songs quickly if upload rules are weak.',
          consideration:
            'They need labeling, reporting, takedown systems, and clear rules for monetization.',
        },
        {
          name: 'Listeners and content creators',
          gain: 'They may enjoy cheaper, personalized, and more accessible music.',
          risk: 'They may be misled about who made a song or whether an artist approved it.',
          consideration:
            'They need clear labels and enough information to decide what they want to support.',
        },
        {
          name: 'Music community and environment',
          gain: 'Responsible tools can expand participation in music creation.',
          risk: 'Trust can weaken if music culture treats human creators as free raw material.',
          consideration:
            'Ethical choices should include community trust, cultural value, and environmental cost.',
        },
      ],
      options: [
        {
          number: 1,
          title: 'Allow AI music with limited restrictions',
          summary:
            'Companies and users could freely create AI music with only basic rules against obvious illegal activity.',
          pro: 'Supports fast innovation, lowers costs, and makes music creation easier for more people.',
          con: 'Gives weak protection to artists and may allow copyrighted songs or voices to be used without consent.',
          recommended: false,
        },
        {
          number: 2,
          title: 'Strictly limit copyrighted training and voice imitation',
          summary:
            'AI companies would need permission before training on copyrighted music, and voice imitation would require clear artist approval.',
          pro: 'Strongly protects artists\' rights and helps prevent fake songs.',
          con: 'May make AI music tools more expensive and reduce useful creative experimentation.',
          recommended: false,
        },
        {
          number: 3,
          title: 'Create licensing, consent, transparency, and accountability',
          summary:
            'Training data would rely on licenses or opt-in agreements, artists would receive payment or credit, and AI songs would be labeled.',
          pro: 'Balances innovation with artist protection, listener transparency, and platform responsibility.',
          con: 'Requires enforcement, money, and cooperation among companies, platforms, and artists.',
          recommended: true,
        },
        {
          number: 4,
          title: 'Build open and opt-in music datasets',
          summary:
            'Public-domain, Creative Commons, and voluntarily submitted music could give developers ethical material to use.',
          pro: 'Creates a positive alternative and helps smaller developers avoid legal risk.',
          con: 'Cannot solve the whole problem unless broader rules also discourage unethical sourcing.',
          recommended: false,
        },
      ],
      activeLens: 0,
      lenses: [
        {
          name: 'Rights',
          body:
            'Options 2 and 3 best respect artists\' rights because they require consent before copyrighted music or recognizable voices are used. Option 1 does not protect those rights enough.',
        },
        {
          name: 'Justice',
          body:
            'Option 3 is fairest overall because artists receive more control and payment, companies can still innovate, and listeners receive clear labels.',
        },
        {
          name: 'Utilitarian',
          body:
            'Option 3 likely creates the greatest overall benefit because it reduces serious harms while preserving many benefits of AI music.',
        },
        {
          name: 'Community',
          body:
            'Option 3 supports trust among artists, listeners, platforms, and companies by making rules visible and cooperative.',
        },
        {
          name: 'Virtue',
          body:
            'A responsible company should show honesty, fairness, and restraint. Option 3 reflects those virtues without rejecting innovation.',
        },
        {
          name: 'Care Ethics',
          body:
            'Option 3 pays attention to relationships. Music is personal, especially when a person\'s voice or style is copied.',
        },
      ],
      rounds: [
        {
          answer: 'B',
          clips: [
            {
              id: 'A',
              sources: audioSources('round1-a'),
              transcript:
                'A short mid-tempo music excerpt with fuller production and a steady groove.',
            },
            {
              id: 'B',
              sources: audioSources('round1-b'),
              transcript:
                'An AI-generated music excerpt selected for comparison with the human-made clip.',
            },
          ],
          explanation:
            'Clip B is the AI-generated clip. The comparison shows why listeners may need clear labels instead of having to guess whether a track was made by a person or generated by AI.',
          reflection:
            'If two clips sound close, should platforms still label AI-generated music clearly?',
        },
        {
          answer: 'A',
          clips: [
            {
              id: 'A',
              sources: audioSources('round2-a'),
              transcript:
                'An AI-generated music excerpt selected for comparison with the human-made clip.',
            },
            {
              id: 'B',
              sources: audioSources('round2-b'),
              transcript:
                'A quiet slower music excerpt with a softer energy level and more open space between sounds.',
            },
          ],
          explanation:
            'Clip A is the AI-generated clip. This round highlights how synthetic music can sound convincing enough that transparency becomes part of the ethical issue.',
          reflection:
            'Should an artist be paid if their earlier work helps train a system that creates similar phrases?',
        },
        {
          answer: 'B',
          clips: [
            {
              id: 'A',
              sources: audioSources('round3-a'),
              transcript:
                'A faster, brighter music excerpt with more forward motion and higher energy.',
            },
            {
              id: 'B',
              sources: audioSources('round3-b'),
              transcript:
                'An AI-generated music excerpt selected for comparison with the human-made clip.',
            },
          ],
          explanation:
            'Clip B is the AI-generated clip. Even when the difference is not obvious, artists and listeners still have a stake in consent, labeling, and fair credit.',
          reflection:
            'Does a realistic AI-style clip make you value human performance more, less, or differently?',
        },
      ],
      answerChoices: [
        { value: 'A', label: 'Clip A' },
        { value: 'B', label: 'Clip B' },
        { value: 'unsure', label: 'Not Sure' },
      ],
      currentRoundIndex: 0,
      selectedAnswer: '',
      answered: false,
      score: 0,
      challengeComplete: false,
      textMode: false,
      reflection: {
        choice: '',
        text: '',
      },
      questions: [
        'Should AI companies get permission before using songs as training data?',
        'Who should own AI-generated songs: the user, the company, the artists whose work shaped the model, or no one?',
        'Should a person\'s voice be legally protected from AI imitation?',
        'Is AI music mainly a helpful creative tool, a threat to human artists, or both?',
        'Should streaming platforms clearly label AI-generated songs for listeners?',
        'How should society balance cheaper music creation with fair payment for human musicians?',
        'Should environmental costs be considered when deciding how freely generative AI tools should be used?',
      ],
    };
  },
  computed: {
    selectedStakeholder() {
      return this.stakeholders[this.activeStakeholder];
    },
    selectedLens() {
      return this.lenses[this.activeLens];
    },
    currentRound() {
      return this.rounds[this.currentRoundIndex];
    },
    feedbackTitle() {
      if (this.selectedAnswer === 'unsure') {
        return `The answer is Clip ${this.currentRound.answer}. Being unsure is part of the point.`;
      }

      return this.selectedAnswer === this.currentRound.answer
        ? 'Correct.'
        : `Not quite. The answer is Clip ${this.currentRound.answer}.`;
    },
  },
  methods: {
    scrollTo(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    submitAnswer(choice) {
      if (this.answered) return;
      this.selectedAnswer = choice;
      this.answered = true;
      if (choice === this.currentRound.answer) {
        this.score += 1;
      }
    },
    nextRound() {
      this.currentRoundIndex += 1;
      this.selectedAnswer = '';
      this.answered = false;
    },
    finishChallenge() {
      this.challengeComplete = true;
    },
    resetChallenge() {
      this.currentRoundIndex = 0;
      this.selectedAnswer = '';
      this.answered = false;
      this.score = 0;
      this.challengeComplete = false;
    },
  },
}).mount('#app');
