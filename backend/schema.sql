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

