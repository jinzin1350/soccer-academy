CREATE TABLE IF NOT EXISTS glory_profiles(
 academy TEXT NOT NULL,
 player TEXT NOT NULL,
 nickname TEXT NOT NULL,
 revision INTEGER NOT NULL DEFAULT 0,
 last_action TEXT NOT NULL DEFAULT '',
 state TEXT NOT NULL,
 PRIMARY KEY (academy,player)
);
CREATE INDEX IF NOT EXISTS glory_board ON glory_profiles(academy,json_extract(state,'$.cup.week'),json_extract(state,'$.cup.age'),json_extract(state,'$.cup.best') DESC);
CREATE TABLE IF NOT EXISTS glory_courses(
 academy TEXT NOT NULL,
 player TEXT NOT NULL,
 completed INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(academy,player)
);
