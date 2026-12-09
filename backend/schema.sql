CREATE TABLE IF NOT EXISTS meal_claims (
  item_id text NOT NULL,
  guest_name text NOT NULL CHECK (char_length(guest_name) BETWEEN 1 AND 60),
  note text NOT NULL DEFAULT '' CHECK (char_length(note) <= 200),
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (item_id, guest_name)
);

CREATE TABLE IF NOT EXISTS gift_draw (
  id integer PRIMARY KEY CHECK (id = 1),
  pairs jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE meal_claims ADD COLUMN IF NOT EXISTS quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0);

INSERT INTO meal_claims (item_id, guest_name, note, created_at)
SELECT item_id, 'Coco que j''aime', note, created_at
FROM meal_claims WHERE guest_name = 'Coco que j''aimme'
ON CONFLICT (item_id, guest_name) DO NOTHING;

DELETE FROM meal_claims WHERE guest_name = 'Coco que j''aimme';

