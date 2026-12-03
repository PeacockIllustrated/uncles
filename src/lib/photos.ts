// Photos of each signature panuozzo, keyed by menu item slug. All from
// Uncle's own Instagram. To swap one, drop a new file in public/menu/ and
// change its path here. Later this can become an optional image column on
// uncles_menu_items that Roma sets from the admin.
export type ItemPhoto = { src: string; alt: string; pos?: string };

export const ITEM_PHOTOS: Record<string, ItemPhoto> = {
  roma: { src: '/menu/roma.webp', alt: 'A half panuozzo with prosciutto crudo and tomato', pos: '50% 45%' },
  milano: { src: '/menu/milano.webp', alt: 'A half panuozzo with mortadella and rocket', pos: '45% 40%' },
  palermo: { src: '/menu/palermo.webp', alt: 'A half panuozzo with spicy salami, roasted peppers and pesto', pos: '50% 40%' },
  rimini: { src: '/menu/rimini.webp', alt: 'Two halves of a panuozzo with turkey, mozzarella, tomato and pesto', pos: '50% 45%' },
  venezia: { src: '/menu/venezia.webp', alt: 'A panuozzo with roasted peppers, rocket and stracciatella', pos: '40% 50%' },
};
