// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-our-paper-mobilekernelbench-can-llms-write-efficient-kernels-for-mobile-devices-is-now-available-on-arxiv",
          title: 'Our paper, MobileKernelBench: Can LLMs Write Efficient Kernels for Mobile Devices?, is now...',
          description: "",
          section: "News",},{id: "news-our-paper-lvomnibench-pioneering-long-audio-video-understanding-evaluation-for-omnimodal-llms-is-now-available-on-arxiv",
          title: 'Our paper, LVOmniBench: Pioneering Long Audio-Video Understanding Evaluation for Omnimodal LLMs, is now...',
          description: "",
          section: "News",},{id: "news-our-paper-edgekernelbench-unified-llm-driven-kernel-generation-for-edge-backends-is-now-available-on-arxiv-we-ve-open-sourced-the-code-and-benchmark-on-github",
          title: 'Our paper, EdgeKernelBench: Unified LLM-Driven Kernel Generation for Edge Backends, is now available...',
          description: "",
          section: "News",},{id: "news-edgekernelbench-and-lvomnibench-have-been-accepted-at-iclr-2027",
          title: '🎉 EdgeKernelBench and LVOmniBench have been accepted at ICLR 2027!',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%75%68%75%61%7A%68%65%6E%67@%7A%6A%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/pillor9", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuhua-zheng-aa7345457", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=7QEgDqwAAAAJ", "_blank");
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
