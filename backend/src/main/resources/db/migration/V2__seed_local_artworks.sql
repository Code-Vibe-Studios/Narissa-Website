INSERT INTO artworks (
    slug, title, description, category, medium, substrate, display_size, year_created,
    price_inr, print_available, print_edition_limit, availability, featured,
    seo_title, seo_description, created_at, updated_at
) VALUES
(
    'golden-pause', 'Golden Pause',
    'A warm, layered original made to hold a quiet moment in the middle of a busy room.',
    'PAINTINGS', 'Oil pastel on canvas', 'Canvas', '20 × 24 in', 2026,
    12000.00, TRUE, 25, 'AVAILABLE', TRUE,
    'Golden Pause | Narissa by P. Ravali', 'Original oil pastel artwork by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
),
(
    'still-becoming', 'Still Becoming',
    'A charcoal study of softness, shadow and the unfinished beauty of becoming.',
    'CHARCOAL_ART', 'Charcoal on paper', 'Artist-grade paper', 'A3', 2026,
    6000.00, FALSE, NULL, 'AVAILABLE', TRUE,
    'Still Becoming | Narissa by P. Ravali', 'Original charcoal artwork by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
),
(
    'garden-window', 'Garden Window',
    'A watercolour memory of light arriving through a window, now held in a private collection.',
    'WATERCOLOURS', 'Watercolour on paper', 'Artist-grade paper', 'A2', 2026,
    10000.00, FALSE, NULL, 'SOLD', TRUE,
    'Garden Window | Narissa by P. Ravali', 'Sold original watercolour by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
),
(
    'blue-hour', 'Blue Hour',
    'A layered original with a late-evening palette, balancing acrylic texture and pastel softness.',
    'PASTEL_ART', 'Acrylic and pastel', 'Canvas', '18 × 24 in', 2026,
    15000.00, TRUE, 20, 'AVAILABLE', TRUE,
    'Blue Hour | Narissa by P. Ravali', 'Original mixed-media artwork by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
),
(
    'a-familiar-face', 'A Familiar Face',
    'A portrait example for made-to-order commissions and meaningful gifts.',
    'PORTRAITS', 'Coloured portrait', 'Artist-grade paper', 'A3', 2026,
    8000.00, FALSE, NULL, 'MADE_TO_ORDER', FALSE,
    'A Familiar Face | Narissa by P. Ravali', 'Portrait commission example by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
),
(
    'little-rituals', 'Little Rituals',
    'A tactile mixed-media craft piece celebrating the tiny rituals that make a home feel personal.',
    'CRAFTS', 'Mixed-media craft', 'Mixed media', '12 × 16 in', 2026,
    4500.00, FALSE, NULL, 'AVAILABLE', FALSE,
    'Little Rituals | Narissa by P. Ravali', 'Original craft piece by P. Ravali.',
    CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
);
