-- previous migration was committed empty; add columns idempotently
ALTER TABLE "cities" ADD COLUMN IF NOT EXISTS "playersMin" INTEGER;
ALTER TABLE "cities" ADD COLUMN IF NOT EXISTS "playersMax" INTEGER;
