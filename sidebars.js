// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/food-insecurity';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents (a "default template" left sidebar), instead of a doc-nav
 * sidebar on the left plus a separate on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in whitepaper.md. If you rename a heading's anchor, change it here too.
 */

const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'food-insecurity',
      label: 'Food Insecurity at UCSB',
      className: 'sidebar-paper-title',
    },

    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Contents</div>',
      defaultStyle: true,
    },

    { type: 'link', label: '1. Introduction', href: `${PAPER}#introduction` },

    {
      type: 'category',
      label: '2. The Problem',
      collapsible: true,
      collapsed: true,
      items: [
        { type: 'link', label: '2.1 History of the Issue', href: `${PAPER}#history-of-the-issue`, className: 'sidebar-sublink' },
        { type: 'link', label: '2.2 Current State of the Research', href: `${PAPER}#current-state-of-the-research`, className: 'sidebar-sublink' },
        { type: 'link', label: '2.3 What this looks like at UCSB', href: `${PAPER}#what-this-looks-like-at-ucsb`, className: 'sidebar-sublink' },
      ],
    },

    {
      type: 'category',
      label: '3. Our Study',
      collapsible: true,
      collapsed: true,
      items: [
        { type: 'link', label: '3.1 Surveying UCSB Students', href: `${PAPER}#surveyucsb`, className: 'sidebar-sublink' },
        { type: 'link', label: '3.2 Most Students Buy and Cook Their Own Food', href: `${PAPER}#results`, className: 'sidebar-sublink' },
        { type: 'link', label: '3.3 About a Third Show Signs of Food Insecurity', href: `${PAPER}#signs-of-food-insecurity`, className: 'sidebar-sublink' },
        { type: 'link', label: '3.4 Students Know About Resources but Don\'t Use Them', href: `${PAPER}#awareness-vs-use`, className: 'sidebar-sublink' },
        { type: 'link', label: '3.5 Time and Location Are the Biggest Barriers', href: `${PAPER}#barriers`, className: 'sidebar-sublink' },
      ],
    },

    {
      type: 'category',
      label: '4. Our Solution',
      collapsible: true,
      collapsed: true,
      items: [
        { type: 'link', label: '4.1 Pop-up Events', href: `${PAPER}#pop-up-events`, className: 'sidebar-sublink' },
        { type: 'link', label: '4.2 Farmers Market-Style Events in Isla Vista', href: `${PAPER}#farmers-market-events`, className: 'sidebar-sublink' },
        { type: 'link', label: '4.3 Cooking Demonstrations', href: `${PAPER}#cooking-demonstrations`, className: 'sidebar-sublink' },
      ],
    },

    {
      type: 'category',
      label: '5. How It Would Work',
      collapsible: true,
      collapsed: true,
      items: [
        { type: 'link', label: 'Phase 1: Short Term (Winter 2027)', href: `${PAPER}#phase-1`, className: 'sidebar-sublink' },
        { type: 'link', label: 'Phase 2: Medium Term (Spring 2027)', href: `${PAPER}#phase-2`, className: 'sidebar-sublink' },
        { type: 'link', label: 'Phase 3: Long Term (Summer 2027 and On)', href: `${PAPER}#phase-3`, className: 'sidebar-sublink' },
      ],
    },

    { type: 'link', label: '6. Conclusion', href: `${PAPER}#conclusion` },

    {
      type: 'category',
      label: 'Appendix',
      collapsible: true,
      collapsed: true,
      items: [
        { type: 'link', label: 'A. Methodology', href: `${PAPER}#methodology`, className: 'sidebar-sublink' },
        { type: 'link', label: 'B. Limitations', href: `${PAPER}#limitations`, className: 'sidebar-sublink' },
      ],
    },

    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
