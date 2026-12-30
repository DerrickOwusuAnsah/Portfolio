// SITE COLOUR
// Change the word between the quote marks, then save (commit) this file.
// Choose from: navy, crimson, teal, green, gold
const SITE = {
  colour: 'navy',

  // true shows the colour buttons to every visitor. false hides them.
  // You can always see them yourself by adding ?colours to the site address.
  showColourButtons: false,
};

// Leave the lines below as they are. An unknown colour name falls back to navy.
document.documentElement.dataset.c = ['navy', 'crimson', 'teal', 'green', 'gold'].includes(SITE.colour) ? SITE.colour : 'navy';
