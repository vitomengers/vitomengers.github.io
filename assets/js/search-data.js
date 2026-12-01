// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about-me",
    title: "About Me",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching-amp-advising",
          title: "Teaching &amp; Advising",
          description: "Thesis advising and course teaching at TU Berlin.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-talks-amp-outreach",
          title: "Talks &amp; Outreach",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "For publications, teaching experience, and outreach activities, see menu points above.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-official-start-of-this-webpage",
          title: 'Official start of this webpage 🎉',
          description: "",
          section: "News",},{id: "news-our-paper-a-robotics-inspired-scanpath-model-reveals-the-importance-of-uncertainty-and-semantic-object-cues-for-gaze-guidance-in-dynamic-scenes-was-accepted-at-the-journal-of-vision",
          title: 'Our paper A robotics-inspired scanpath model reveals the importance of uncertainty and semantic...',
          description: "",
          section: "News",},{id: "news-lab-demos-for-giovanni-beltrame-and-stephen-fiore",
          title: 'Lab demos for Giovanni Beltrame and Stephen Fiore.',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-icra25",
          title: 'Two papers accepted at ICRA25!',
          description: "",
          section: "News",},{id: "news-lab-demo-for-tucker-hermans",
          title: 'Lab demo for Tucker Hermans.',
          description: "",
          section: "News",},{id: "news-two-poster-presentations-today-at-the-german-robotics-conference",
          title: 'Two poster presentations today at the German Robotics Conference.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-another-vito-vito-trianni",
          title: 'Lab demo for another Vito – Vito Trianni.',
          description: "",
          section: "News",},{id: "news-our-paper-no-plan-but-everything-under-control-robustly-solving-sequential-tasks-with-dynamically-composed-gradient-descent-is-nominated-for-icra25-best-paper",
          title: 'Our paper No Plan but Everything Under Control: Robustly Solving Sequential Tasks with...',
          description: "",
          section: "News",},{id: "news-lab-demo-for-kevin-o-regan",
          title: 'Lab demo for Kevin O’Regan.',
          description: "",
          section: "News",},{id: "news-two-conference-paper-presentations-and-two-workshop-presentations-over-the-next-days-at-icra",
          title: 'Two conference paper presentations and two workshop presentations over the next days at...',
          description: "",
          section: "News",},{id: "news-icra-best-paper-in-planning-and-control-for-our-paper-no-plan-but-everything-under-control-robustly-solving-sequential-tasks-with-dynamically-composed-gradient-descent",
          title: 'ICRA Best Paper in Planning and Control for our paper No Plan but...',
          description: "",
          section: "News",},{id: "news-lab-demo-for-tony-prescott",
          title: 'Lab demo for Tony Prescott.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-fumiya-iida",
          title: 'Lab demo for Fumiya Iida.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-john-tsotsos",
          title: 'Lab demo for John Tsotsos.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-dario-floreano",
          title: 'Lab demo for Dario Floreano.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-will-warren",
          title: 'Lab demo for Will Warren.',
          description: "",
          section: "News",},{id: "news-lab-demo-for-jacob-yates",
          title: 'Lab demo for Jacob Yates.',
          description: "",
          section: "News",},{id: "news-i-was-interviewed-for-the-robotics-and-automation-magazine-find-the-interview-here",
          title: 'I was interviewed for the Robotics and Automation Magazine. Find the interview here!...',
          description: "",
          section: "News",},{id: "news-lab-demo-and-participation-at-the-rig-technical-committee-workshop-manipulate-anything-anywhere-anytime",
          title: 'Lab demo and participation at the RIG Technical Committee Workshop “Manipulate Anything, Anywhere,...',
          description: "",
          section: "News",},{id: "news-i-participated-in-the-berlin-science-week-science-slam-see-my-slam-here",
          title: 'I participated in the Berlin Science Week Science Slam! See my slam here....',
          description: "",
          section: "News",},{id: "news-i-was-interviewed-for-the-podcast-series-of-the-german-research-foundation-on-excellent-research-find-the-exzellent-erklärt-episode-here-in-german",
          title: 'I was interviewed for the podcast series of the German Research Foundation on...',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-icra26",
          title: 'One paper accepted at ICRA26!',
          description: "",
          section: "News",},{id: "news-lab-demo-for-thomas-dohmke",
          title: 'Lab demo for Thomas Dohmke.',
          description: "",
          section: "News",},{id: "news-poster-presentation-today-at-the-german-robotics-conference",
          title: 'Poster presentation today at the German Robotics Conference.',
          description: "",
          section: "News",},{id: "news-poster-presentation-with-patrick-and-me-today-at-icra26",
          title: 'Poster presentation with Patrick and me today at ICRA26.',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-sab26",
          title: 'Two papers accepted at SAB26!',
          description: "",
          section: "News",},{id: "news-one-paper-accepted-at-aies26",
          title: 'One paper accepted at AIES26!',
          description: "",
          section: "News",},{id: "news-aicon-robot-demo-for-many-of-germany-s-leading-roboticists-at-the-rig-general-meeting-in-berlin",
          title: 'AICON robot demo for many of Germany’s leading roboticists at the RIG General...',
          description: "",
          section: "News",},{id: "news-dafna-is-presenting-our-paper-at-aies26-today",
          title: 'Dafna is presenting our paper at AIES26 today!',
          description: "",
          section: "News",},{id: "news-our-sab26-workshop-one-idea-many-names-internal-models-of-the-world-in-natural-and-artificial-systems-took-place-today-i-co-organized-the-workshop-moderated-the-panel-and-gave-a-talk-on-aicon",
          title: 'Our SAB26 workshop One Idea, Many Names? Internal Models of the World in...',
          description: "",
          section: "News",},{id: "news-presented-two-papers-at-sab26-applying-aicon-beyond-robotics-without-hand-written-behavior-rules-or-planning-it-produces-the-collective-motion-of-animal-groups-and-predicts-where-human-planning-breaks-down-in-a-clinical-test",
          title: 'Presented two papers at SAB26 applying AICON beyond robotics: without hand-written behavior rules...',
          description: "",
          section: "News",},{id: "news-our-tutorial-behavior-generation-for-the-real-world-a-tutorial-on-aicon-is-now-available-on-arxiv-together-with-an-open-source-implementation",
          title: 'Our tutorial Behavior Generation for the Real World: A Tutorial on AICON is...',
          description: "",
          section: "News",},{id: "outreach-participation-in-i-m-a-scientist-get-me-out-of-here",
          title: 'Participation in “I’m a Scientist – Get Me Out of Here!”',
          description: "Participation in a nationwide dialogue initiative connecting school students directly with researchers",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/22_im_a_scientist/";
            },},{id: "outreach-robot-demos-at-the-long-night-of-the-sciences",
          title: 'Robot Demos at the Long Night of the Sciences',
          description: "Lab demonstrations by the Robotics and Biology Laboratory at TU Berlin&#39;s &quot;Lange Nacht der Wissenschaften&quot;",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/22_lange_nacht/";
            },},{id: "outreach-girl-39-s-day-at-science-of-intelligence",
          title: 'Girl&amp;#39;s Day at Science of Intelligence',
          description: "Full-day event to inspire German school girls to pursue a career in science",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/23_girlsday/";
            },},{id: "outreach-interactive-presentation-and-demo-at-the-alexander-von-humboldt-foundation-s-annual-alumni-event",
          title: 'Interactive Presentation and Demo at the Alexander von Humboldt Foundation’s Annual Alumni Event...',
          description: "Interdisciplinary Exchanges &amp; Public Outreach",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/24_avh/";
            },},{id: "outreach-podcast-interview-about-my-research-in-german",
          title: 'Podcast Interview About My Research (in German)',
          description: "Podcast of the DFG (German Research Foundation) &quot;Exzellent Erklärt&quot;",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/25_podcast/";
            },},{id: "outreach-science-slam-at-the-berlin-science-week",
          title: 'Science Slam at the Berlin Science Week',
          description: "Title of my Slam -- &quot;Why my robot is still stupid&quot;",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/25_science_slam/";
            },},{id: "outreach-panel-discussion-at-the-reading-series-quot-science-for-fiction-quot-in-german",
          title: 'Panel Discussion at the Reading Series &amp;quot;Science for Fiction&amp;quot; (in German)',
          description: "Reading of Emma Braslavsky&#39;s &quot;Ich bin dein Mensch&quot; and panel discussion on human and artificial intelligence, Bruno-Lösche-Bibliothek Berlin, 10 November 2026",
          section: "Outreach",handler: () => {
              window.location.href = "/outreach/26_science_for_fiction/";
            },},{id: "talks-talk-scioi-s-scientific-networking-days-differentiable-interconnected-recursive-estimation",
          title: 'Talk @ SCIoI’s Scientific Networking Days Differentiable Interconnected Recursive Estimation',
          description: "",
          section: "Talks",},{id: "talks-poster-icra23-combining-motion-and-appearance-for-robust-probabilistic-object-segmentation-in-real-time-together-with-manuel-baum",
          title: 'Poster @ ICRA23 Combining Motion and Appearance for Robust Probabilistic Object Segmentation in...',
          description: "",
          section: "Talks",},{id: "talks-invited-talk-iridia-seminar-université-libre-de-bruxelles-from-segmentation-to-collaboration-exploring-the-role-of-robust-estimation-of-object-segmentation-in-achieving-robust-collective-estimation",
          title: 'Invited Talk @ IRIDIA Seminar (Université Libre de Bruxelles) From Segmentation to Collaboration:...',
          description: "",
          section: "Talks",},{id: "talks-talk-scioi-s-scientific-networking-days-interdisciplinary-applications-of-interconnected-recursive-estimators",
          title: 'Talk @ SCIoI’s Scientific Networking Days   Interdisciplinary Applications of Interconnected Recursive Estimators',
          description: "",
          section: "Talks",},{id: "talks-talk-scioi-s-thursday-morning-talks-principles-at-play-what-is-intelligence-together-with-aravind-battaje",
          title: 'Talk @ SCIoI’s Thursday Morning Talks Principles at Play: What is Intelligence? –...',
          description: "",
          section: "Talks",},{id: "talks-talk-netsci24-centrality-certainty-correlation-in-heterogeneous-opinion-dynamics-together-with-mohsen-raoufi",
          title: 'Talk @ NetSci24 Centrality-Certainty Correlation in Heterogeneous Opinion Dynamics – Together with Mohsen...',
          description: "",
          section: "Talks",},{id: "talks-talk-amp-amp-poster-scioi-s-scientific-networking-days-gradient-descent-through-interconnected-recursive-estimators",
          title: 'Talk &amp;amp;amp; Poster @ SCIoI’s Scientific Networking Days Gradient Descent through Interconnected Recursive...',
          description: "",
          section: "Talks",},{id: "talks-poster-grc25-aicon-a-representation-for-adaptive-behavior",
          title: 'Poster @ GRC25   AICON: A Representation for Adaptive Behavior',
          description: "",
          section: "Talks",},{id: "talks-poster-grc25-a-handy-solution-to-kinematic-structure-estimation-together-with-adrian-pfisterer",
          title: 'Poster @ GRC25 A Handy Solution to Kinematic Structure Estimation – Together with...',
          description: "",
          section: "Talks",},{id: "talks-poster-icra25-workshop-learning-meets-model-based-methods-for-contact-rich-manipulation-stop-merging-start-separating-why-merging-learning-and-modeling-won-t-solve-manipulation-but-separating-the-general-from-the-specific-will",
          title: 'Poster @ ICRA25 Workshop “Learning Meets Model-Based Methods for Contact-Rich Manipulation” Stop Merging,...',
          description: "",
          section: "Talks",},{id: "talks-talk-amp-amp-poster-icra25-no-plan-but-everything-under-control-robustly-solving-sequential-tasks-with-dynamically-composed-gradient-descent",
          title: 'Talk &amp;amp;amp; Poster @ ICRA25 No Plan but Everything Under Control: Robustly Solving...',
          description: "",
          section: "Talks",},{id: "talks-poster-icra25-workshop-beyond-the-lab-robust-planning-and-control-in-real-world-scenarios-no-plan-but-everything-under-control",
          title: 'Poster @ ICRA25 Workshop “Beyond the Lab: Robust Planning and Control in Real...',
          description: "",
          section: "Talks",},{id: "talks-poster-grc26-when-gradients-are-enough-non-stationary-potential-fields-for-reactive-control",
          title: 'Poster @ GRC26 When Gradients Are Enough: Non-Stationary Potential Fields for Reactive Control...',
          description: "",
          section: "Talks",},{id: "talks-poster-icra26-coupled-particle-filters-for-robust-affordance-estimation-together-with-patrick-lowin",
          title: 'Poster @ ICRA26 Coupled Particle Filters for Robust Affordance Estimation – Together with...',
          description: "",
          section: "Talks",},{id: "talks-talk-scioi-focus-days-active-interconnect-aicon-in-robotics-and-biology",
          title: 'Talk @ SCIoI Focus Days   Active Interconnect (AICON) in Robotics and Biology',
          description: "",
          section: "Talks",},{id: "talks-talk-sab26-workshop-one-idea-many-names-internal-models-of-the-world-in-natural-and-artificial-systems-active-interconnect-aicon-a-different-type-of-world-model",
          title: 'Talk @ SAB26 Workshop “One Idea, Many Names? Internal Models of the World...',
          description: "",
          section: "Talks",},{id: "talks-talk-sab26-a-mechanistic-model-for-collective-motion-from-sensorimotor-regularities",
          title: 'Talk @ SAB26   A Mechanistic Model for Collective Motion from Sensorimotor Regularities',
          description: "",
          section: "Talks",},{id: "teachings-responsible-for-exercises-basics-of-robot-control",
          title: 'Responsible for Exercises — Basics of Robot Control',
          description: "Exercise instructor and assessor for course &quot;Robotics&quot;.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/21_robotics/";
            },},{id: "teachings-responsible-for-exercises-recursive-estimation",
          title: 'Responsible for Exercises — Recursive Estimation',
          description: "Exercise instructor and assessor for course &quot;Robotics&quot;.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/22_robotics/";
            },},{id: "teachings-advisor-course-quot-robotics-project-quot",
          title: 'Advisor — Course &amp;quot;Robotics Project&amp;quot;',
          description: "Supervised student projects, guided presentations and report writing, provided technical mentorship.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/22_robotics_project/";
            },},{id: "teachings-advisor-course-quot-robotics-seminar-quot",
          title: 'Advisor — Course &amp;quot;Robotics Seminar&amp;quot;',
          description: "Supervised student presentations and writing, facilitated seminar discussions.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/22_robotics_seminar/";
            },},{id: "teachings-responsible-for-exercises-visual-servoing",
          title: 'Responsible for Exercises — Visual Servoing',
          description: "Exercise instructor and assessor for course &quot;Robotics&quot;.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/23_robotics/";
            },},{id: "teachings-advisor-master-thesis-quot-tracking-hand-motion-to-infer-object-motion-constraints-quot",
          title: 'Advisor — Master Thesis &amp;quot;Tracking Hand Motion to Infer Object Motion Constraints&amp;quot;',
          description: "Co-Advised with Xing Li; Supervised and Examined by Oliver Brock &amp; Guillermo Gallego",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/24_ms_adrian/";
            },},{id: "teachings-advisor-master-thesis-quot-estimating-robust-affordances-from-vision-by-combining-multiple-models-quot",
          title: 'Advisor — Master Thesis &amp;quot;Estimating Robust Affordances from Vision by Combining Multiple Models&amp;quot;...',
          description: "Supervised and Examined by Oliver Brock &amp; Guillermo Gallego",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/24_ms_patrick/";
            },},{id: "teachings-responsible-for-exercises-amp-lecture-advanced-robot-control",
          title: 'Responsible for Exercises &amp;amp; Lecture — Advanced Robot Control',
          description: "Lecture delivery and exercise supervision in course &quot;Robotics&quot;.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/24_robotics/";
            },},{id: "teachings-advisor-course-quot-robotics-seminar-quot",
          title: 'Advisor — Course &amp;quot;Robotics Seminar&amp;quot;',
          description: "Supervised student presentations and writing, facilitated seminar discussions.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/24_robotics_seminar/";
            },},{id: "teachings-advisor-master-thesis-quot-comparing-the-mechanisms-of-plan-generation-in-humans-and-machines-via-failure-modes-quot",
          title: 'Advisor — Master Thesis &amp;quot;Comparing the Mechanisms of Plan Generation in Humans and...',
          description: "Supervised and Examined by Oliver Brock &amp; Eva Wiese",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/25_ms_antonia/";
            },},{id: "teachings-advisor-master-thesis-quot-dynamically-leveraging-sensorimotor-regularities-by-integrating-perception-and-behavior-generation-quot",
          title: 'Advisor — Master Thesis &amp;quot;Dynamically Leveraging Sensorimotor Regularities by Integrating Perception and Behavior...',
          description: "Co-Advised with Aravind Battaje &amp; Alexander Koenig; Supervised and Examined by Oliver Brock &amp; Marc Toussaint",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/25_ms_malte/";
            },},{id: "teachings-responsible-for-exercises-amp-lecture-motion-planning",
          title: 'Responsible for Exercises &amp;amp; Lecture — Motion Planning',
          description: "Lecture delivery and exercise supervision in course &quot;Robotics&quot;.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/25_robotics/";
            },},{id: "teachings-advisor-course-quot-robotics-project-quot",
          title: 'Advisor — Course &amp;quot;Robotics Project&amp;quot;',
          description: "Supervised student projects, guided presentations and report writing, provided technical mentorship.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/25_robotics_project/";
            },},{id: "teachings-advisor-master-thesis-quot-active-interconnections-as-a-mechanistic-model-for-collective-behavior-quot",
          title: 'Advisor — Master Thesis &amp;quot;Active Interconnections as a Mechanistic Model for Collective Behavior&amp;quot;...',
          description: "Supervised and Examined by Oliver Brock &amp; Pawel Romanczuk",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/26_ms_duc/";
            },},{id: "teachings-advisor-and-organizer-course-quot-robotics-seminar-quot",
          title: 'Advisor and Organizer — Course &amp;quot;Robotics Seminar&amp;quot;',
          description: "Administrative Organization, Overarching Topic Conception, and Supervising student presentations and writing, facilitated seminar discussions.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/26_robotics_seminar/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%76.%6D%65%6E%67%65%72%73@%74%75-%62%65%72%6C%69%6E.%64%65", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=4Yp4lRwAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/vito-mengers", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
